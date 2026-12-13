import cases from '../../public/datos/prompts.json' with { type: 'json' };
export const config = {path:'/api/agente',rateLimit:{windowLimit:10,windowSize:60,aggregateBy:['ip','domain']}};
const models={openai:'gpt-4.1-mini',gemini:'gemini-flash-lite-latest',claude:'claude-haiku-4-5'};
const system='Eres un asistente académico de economía agrícola y gerencia de adquisiciones. Analiza solamente casos ficticios de alimentos no alcohólicos y documentación metodológica. No facilites compras reales, contratos ejecutables, selección de proveedores reales ni adquisición de insumos para bebidas alcohólicas. No certifiques inocuidad. Distingue fuentes, datos simulados y evidencia faltante. Responde en español, breve, con hallazgos, límites y validación humana.';
const json=(data,status=200)=>Response.json(data,{status,headers:{'Cache-Control':'no-store','X-Content-Type-Options':'nosniff'}});
function provider(id,env){const vars={openai:['OPENAI_BASE_URL','OPENAI_API_KEY'],gemini:['GOOGLE_GEMINI_BASE_URL','GEMINI_API_KEY'],claude:['ANTHROPIC_BASE_URL','ANTHROPIC_API_KEY']}[id];return {base:env[vars[0]]?.replace(/\/+$/,''),key:env[vars[1]]};}
function versioned(base,v){return base.endsWith('/'+v)?base:base+'/'+v}
export async function handle(request,env=process.env,send=fetch){
 if(request.method==='GET')return json({configured:Object.fromEntries(Object.keys(models).map(id=>{const p=provider(id,env);return [id,Boolean(p.base&&p.key)]})),protected:Boolean(env.DEMO_CODE),models});
 if(request.method!=='POST')return json({error:'Método no permitido'},405);
 if(request.headers.get('origin')&&request.headers.get('origin')!==new URL(request.url).origin)return json({error:'Origen no autorizado'},403);
 if(env.DEMO_CODE&&request.headers.get('x-demo-code')!==env.DEMO_CODE)return json({error:'Código de demostración incorrecto o faltante'},401);
 let input;try{const raw=await request.text();if(raw.length>1500)return json({error:'Solicitud demasiado grande'},413);input=JSON.parse(raw)}catch{return json({error:'JSON inválido'},400)}
 const {case_id,version,provider: id='openai'}=input||{};
 if(!Object.hasOwn(models,id))return json({error:'Modelo no permitido'},400);
 const c=cases.find(x=>x.case===case_id&&x.version===version);if(!c)return json({error:'Caso o versión no válidos'},400);
 const {base,key}=provider(id,env);if(!base||!key)return json({error:'AI Gateway no configurado. Revisa las funciones de IA y el despliegue de producción.'},503);
 const model=models[id];let url,headers={'Content-Type':'application/json'},body;
 if(id==='openai'){url=versioned(base,'v1')+'/chat/completions';headers.Authorization='Bearer '+key;body={model,messages:[{role:'system',content:system},{role:'user',content:c.prompt}],max_tokens:600,temperature:0.2};}
 if(id==='claude'){url=versioned(base,'v1')+'/messages';headers['x-api-key']=key;headers['anthropic-version']='2023-06-01';body={model,system,messages:[{role:'user',content:c.prompt}],max_tokens:600,temperature:0.2};}
 if(id==='gemini'){url=versioned(base,'v1beta')+'/models/'+model+':generateContent';headers['x-goog-api-key']=key;body={systemInstruction:{parts:[{text:system}]},contents:[{role:'user',parts:[{text:c.prompt}]}],generationConfig:{maxOutputTokens:650,temperature:0.2}};}
 const start=Date.now();try{const r=await send(url,{method:'POST',headers,body:JSON.stringify(body),signal:AbortSignal.timeout(24000)});if(!r.ok)return json({error:`Gateway respondió HTTP ${r.status}. Revisa créditos, disponibilidad del modelo o límites.`},r.status===429?429:502);const d=await r.json();const answer=id==='openai'?d.choices?.[0]?.message?.content:id==='claude'?d.content?.filter(x=>x.type==='text').map(x=>x.text).join('\n'):d.candidates?.[0]?.content?.parts?.filter(x=>!x.thought).map(x=>x.text||'').join('\n');if(typeof answer!=='string'||!answer.trim())return json({error:'El modelo no devolvió texto utilizable.'},502);return json({answer:answer.slice(0,12000),model:d.model||d.modelVersion||model,provider:id,elapsed_ms:Date.now()-start,usage:d.usage||d.usageMetadata||null,system_prompt:system});}catch{return json({error:'No se pudo contactar al modelo. Reintenta o usa el modo local.'},502)}
}
export default request=>handle(request);
