// Valoración académica manual, no pronóstico ni recomendación de compra.
export function assessRisk(raw={}){
 const r=raw&&typeof raw==='object'?raw:{};const level=x=>Number.isInteger(x)&&x>=1&&x<=5;const p=Object.hasOwn(r,'p')?r.p:3,i=Object.hasOwn(r,'i')?r.i:4;
 const pick=(x,opts)=>opts.includes(x)?x:'sin dato';
 const evidence={proveedor:pick(r.provider,['individual','asociacion','intermediario']),acuerdo:pick(r.contract,['verbal','registro','anexo']),transporte:pick(r.transport,['pendiente','registrado']),calidad:pick(r.quality,['pendiente','registrado'])};
 const alerts=[];if(evidence.proveedor==='sin dato')alerts.push('Identificación del registro pendiente.');if(['sin dato','verbal'].includes(evidence.acuerdo))alerts.push('No consta evidencia documental suficiente del acuerdo.');if(evidence.transporte!=='registrado')alerts.push('Evidencia de transporte pendiente de revisión.');if(evidence.calidad!=='registrado')alerts.push('Evidencia de calidad y trazabilidad pendiente de revisión.');if(!alerts.length)alerts.push('Existen registros declarados; su contenido y validez todavía requieren revisión independiente.');
 const valid=level(p)&&level(i),score=valid?p*i:null;return {id:'R-MP1',referencia:12,probabilidad:valid?p:null,impacto:valid?i:null,puntaje:score,nivel:!valid?'sin dato':score>=15?'alto':score>=8?'medio':'bajo',evidencia:evidence,alertas:alerts,limite:'Valoración manual ilustrativa de 1 a 5. Evidencias no modifican automáticamente el puntaje. No predice merma, certifica inocuidad ni determina elegibilidad a incentivos.'};
}
