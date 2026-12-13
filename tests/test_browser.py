from pathlib import Path
import json, os
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1];out=Path(os.environ.get('FPI_OUTPUT',str(root/'test-output')));out.mkdir(exist_ok=True,parents=True)
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.environ.get('CHROMIUM','/usr/bin/chromium'),headless=True,args=['--no-sandbox']);page=b.new_page(viewport={'width':1280,'height':1000},accept_downloads=True);errors=[];page.on('pageerror',lambda e:errors.append(str(e))); checks=[]
 def ok(name,condition):assert condition,name;checks.append(name)
 def shot(name):page.screenshot(path=str(out/name),full_page=True)
 def serve(route):
  if route.request.url.endswith('/api/agente'):
   if route.request.method=='GET':route.fulfill(json={'configured':{'openai':True}})
   else:
    assert route.request.post_data_json=={'case_id':'M01','version':'V3','provider':'openai'};route.fulfill(json={'answer':'Respuesta de prueba del transporte. No fue generada por un LLM.','model':'MOCK','elapsed_ms':10})
  else:route.fulfill(status=200,content_type='text/html',body=(root/'public/index.html').read_text())
 def load():
  page.evaluate("Object.defineProperty(window,'localStorage',{configurable:true,value:{getItem:k=>window.__db?.[k]??null,setItem:(k,v)=>(window.__db??={})[k]=v}})")
  page.set_content((root/'public/index.html').read_text());page.evaluate("() => {window.fetch=async (url,opts)=>{if(url!='/api/agente')throw Error('ruta incorrecta');if(opts?.method==='POST'){window.__request=JSON.parse(opts.body);return {ok:true,json:async()=>({answer:'Respuesta de prueba del transporte. No fue generada por un LLM.',model:'MOCK',elapsed_ms:10})}}return {ok:true,json:async()=>({configured:{openai:true}})}}}")
 load();ok('Variación mayorista',page.locator('#m1').inner_text()=='10,0 %');ok('Variación productor',page.locator('#m2').inner_text()=='4,0 %');shot('01_mercado.png')
 page.locator('[data-next=agreements]').click();ok('Navegación acuerdos',page.locator('#agreements').is_visible());page.locator('#c0').check();ok('Alerta discrepancia', 'Revisa' in page.locator('#score').inner_text());page.locator('#c0').uncheck();page.locator('#saveAgreement').click();ok('Evaluación guardada',page.locator('#count').inner_text()=='1');shot('02_acuerdos.png')
 page.locator('[data-next=quality]').click();ok('Calidad', 'evaluación profesional' in page.locator('#qualityRows').inner_text());shot('03_calidad.png')
 page.locator('[data-next=ai]').click();page.locator('#local').click();ok('Referencia identificada', 'NO LLM' in page.locator('#meta').inner_text());shot('04_agente.png');page.locator('#check').click();page.wait_for_function("document.querySelector('#notice').textContent.includes('configurado')");page.locator('#run').click();page.wait_for_function("document.querySelector('#answer').textContent.includes('No fue generada')");ok('Contrato de transporte simulado', 'MOCK' in page.locator('#meta').inner_text() and page.evaluate('window.__request')=={'case_id':'M01','version':'V3','provider':'openai'});page.locator('#review').select_option('parcial');page.locator('#saveAI').click();shot('05_gateway_mock.png');page.locator('#audit').evaluate('(e)=>e.open=true');shot('06_historial.png');ok('Registros',page.locator('#count').inner_text()=='4');ok('Persistencia en sustituto de almacenamiento',page.evaluate("JSON.parse(localStorage.getItem('fresvino-agro-v3')).length")==4);page.locator('#audit').evaluate('(e)=>e.open=true');
 with page.expect_download() as d:page.locator('#exportPrompts').click()
 d.value.save_as(str(out/'prompts.json'));ok('18 prompts exportados',len(json.loads((out/'prompts.json').read_text()))==18)
 with page.expect_download() as d:page.locator('#export').click()
 d.value.save_as(str(out/'historial.json'));ok('Historial exportado',len(json.loads((out/'historial.json').read_text()))==4);ok('Sin errores JS',not errors)
 page.set_viewport_size({'width':390,'height':844});ok('Sin desbordamiento móvil',page.evaluate('document.documentElement.scrollWidth<=innerWidth'));shot('07_movil.png');b.close();(out/'validacion.json').write_text(json.dumps({'pruebas':checks,'aprobadas':len(checks),'llm_real':False,'transporte':'fetch y almacenamiento sustituidos en Chromium; navegación bloqueada por entorno'},ensure_ascii=False,indent=2));print(len(checks),'pruebas de navegador aprobadas')
