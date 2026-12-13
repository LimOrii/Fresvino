from playwright.sync_api import sync_playwright
from pathlib import Path
import json
out=Path(__file__).resolve().parents[1]/'test-output'
root=Path(__file__).resolve().parents[1]/'public'
out.mkdir(parents=True,exist_ok=True)
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox'])
 page=b.new_page(viewport={'width':1440,'height':1000},device_scale_factor=1,accept_downloads=True)
 errors=[]; page.on('pageerror',lambda e:errors.append(str(e)))
 page.evaluate("Object.defineProperty(window,'localStorage',{value:{getItem:k=>window.__local?.[k]??null,setItem:(k,v)=>(window.__local??={})[k]=v}})");page.set_content((root/'index.html').read_text());page.wait_for_selector('h1');page.screenshot(path=str(out/'01_dashboard.png'),full_page=True)
 def nav(v):page.locator(f'.nav[data-nav="{v}"]').click();page.wait_for_timeout(100)
 nav('plan');page.screenshot(path=str(out/'02_matriz.png'),full_page=True); page.locator('[data-row=P01][data-field=budget]').fill('30000');page.locator('[data-row=P01][data-field=budget]').press('Tab');assert '110.000' in page.locator('main').inner_text();page.locator('#saveMake').click()
 nav('execute');assert '88.00/100' in page.locator('main').inner_text();page.locator('#saveRank').click();page.screenshot(path=str(out/'03_evaluacion.png'),full_page=True)
 nav('control');page.locator('[data-row=P01][data-field=actual]').fill('32000');page.locator('[data-row=P01][data-field=actual]').press('Tab');assert '32.000' in page.locator('main').inner_text();page.screenshot(path=str(out/'04_control.png'),full_page=True)
 nav('close');page.locator('#saveGate').click();assert 'Pendiente: faltan evidencias' in page.locator('main').inner_text()
 nav('agent');page.locator('#runLocal').click();assert 'No se acredita' in page.locator('#answer').inner_text();page.screenshot(path=str(out/'05_copiloto.png'),full_page=True);page.locator('#batch').click();assert '18 prompts' in page.locator('#notice').inner_text()
 with page.expect_download() as d:page.locator('#exportPrompts').click()
 d.value.save_as(str(out/'prompts.json'));assert len(json.loads((out/'prompts.json').read_text()))==18
 nav('validate');page.locator('#tests').click();assert '13/13 aprobadas' in page.locator('main').inner_text(),page.locator('main').inner_text();page.screenshot(path=str(out/'06_validacion.png'),full_page=False)
 nav('audit');assert 'Comparación multicriterio' in page.locator('main').inner_text();page.screenshot(path=str(out/'07_auditoria.png'),full_page=False)
 with page.expect_download() as d:page.locator('#exportDB').click()
 d.value.save_as(str(out/'respaldo_pruebas.json'))
 assert page.evaluate("JSON.parse(localStorage.getItem('fpi-2026-v1')).rows[0].budget")==30000;nav('plan');assert page.locator('[data-row=P01][data-field=budget]').input_value()=='30000';nav('knowledge');page.locator('#search').fill('presupuesto');page.locator('#searchBtn').click();assert '[F3]' in page.locator('main').inner_text()
 # Transport fixture: no external inference.
 nav('agent');page.evaluate("() => {window.fetch=async (url,opts)=>{if(url!='/api/agente')throw Error('ruta incorrecta');if(opts.method==='POST'){window.__request=JSON.parse(opts.body);return {ok:true,json:async()=>({answer:'Respuesta de fixture de integración, no generativa.',model:'mock',elapsed_ms:10,provider:'openai'})}}return {ok:true,json:async()=>({configured:{openai:true},protected:false})}}}") ;page.locator('#checkGateway').click();page.wait_for_function("document.querySelector('#notice').textContent.includes('configurado')");page.locator('#runAPI').click();page.wait_for_function("document.querySelector('#answer').textContent.includes('fixture')");page.screenshot(path=str(out/'08_gateway_mock.png'),full_page=True)
 assert page.evaluate('window.__request')=={'case_id':'C01','version':'V3','provider':'openai'};nav('plan');assert page.locator('[data-row=P01][data-field=budget]').input_value()=='30000';assert not errors,errors
 print('13/13 pruebas internas; navegador set_content, almacenamiento simulado, exportaciones, búsqueda y contrato simulado aprobados; sin inferencia real.')
 (out/'resultado_pruebas.json').write_text(json.dumps({'motor_local':'13/13','browser':'edición, decisiones, lote, exportación, almacenamiento simulado, búsqueda, estado y respuesta mock Gateway','errors':errors,'live_llm':False},ensure_ascii=False,indent=2));b.close()
