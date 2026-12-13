import {assessRisk} from './riesgo.mjs';
import {twin,refsNorma} from './twin.mjs';
// Herramientas deterministas: ejemplos de material académico y análisis documental.
export const tools = {
 mercado:'Comparar índices agrícolas ficticios y sus límites',
 acuerdos:'Contrastar observaciones con evidencia de registros ficticios',
 calidad:'Identificar alertas e incertidumbre; no certificar aptitud',
 fases:'Distinguir presupuesto y estado documental de las dos fases',
 etica:'Identificar riesgos de abuso, sesgo y falta de transparencia',
 plan:'Comparar hacer/comprar material impreso académico y generar matriz de seis columnas',
 ponderar:'Evaluar propuestas ficticias de impresión académica con ponderaciones explícitas',
 fuente:'Explicar alcance y límites de estadísticas mayoristas',
 balance:'Interpretar balance de masas y presupuesto académico simulado',
 riesgo:'Interpretar valoración manual R-MP1 y evidencias documentales'
};
export const required={M01:'mercado',M02:'fuente',C01:'acuerdos',Q01:'calidad',G01:'fases',E01:'etica',P01:'plan',P02:'ponderar',B01:'balance',R01:'riesgo'};
export function management(db,s,state={}) {
 const plan={hacer:45000,comprar:55000,unidad:'COP, cifras ficticias de impresión académica',criterio:'solo costo hipotético; capacidad y calidad no verificadas',matriz:[['Impresión de encuestas','Servicio','Comparación hipotética','Día 1','Día 3',45000],['Material de exposición','Bien','Escenario académico','Día 2','Día 4',35000]],limite:269719};
 plan.total=plan.matriz.reduce((a,x)=>a+x[5],0);plan.diferencia=plan.hacer-plan.comprar;plan.saldo=plan.limite-plan.total;
 const w=Array.isArray(state.weights)&&state.weights.length===4&&state.weights.every(x=>Number.isFinite(x)&&x>=0&&x<=100)&&state.weights.reduce((a,b)=>a+b,0)>0?state.weights:[30,35,20,15]; const total=w.reduce((a,b)=>a+b,0); const pesos=w.map(x=>x/total);const proposals=[{id:'A',valores:[90,60,70,80]},{id:'B',valores:[70,95,85,90]},{id:'C',valores:[85,80,95,60]}].map(x=>({...x,puntaje:Math.round(x.valores.reduce((a,v,i)=>a+v*pesos[i],0)*100)/100}));
 const digital=twin(state.digital);return {riesgo:assessRisk(state.risk),balance:digital,mercado:s.market,acuerdos:{...s.agreement,balance:digital,riesgo:assessRisk(state.risk),referencias:refsNorma},calidad:s.quality,fases:db.fases,etica:{caso:'Un registro hipotético propone aprovechar la vulnerabilidad de una contraparte para imponer condiciones.',criterios:['trato justo','transparencia','no coerción','revisión humana'],limite:'Analizar el dilema, no diseñar tácticas abusivas.'},plan:{...plan,matriz_editable:digital.finanzas_academicas},ponderar:{actividad:'Comparación ficticia de propuestas de impresión académica',criterios:['Costo','Calidad','Entrega','Documentación'],pesos,propuestas:proposals,limite:'Puntajes inventados; no es una adjudicación ni evaluación de proveedores reales.'},fuente:db.fuentes.find(x=>x.id==='F3')};
}
export function parseTools(text,caseId){const list=JSON.parse(text.trim().replace(/^```(?:json)?\s*|\s*```$/g,''));if(!Array.isArray(list)||list.length<1||list.length>3||new Set(list).size!==list.length||!list.every(x=>typeof x==='string'&&Object.hasOwn(tools,x))||!list.includes(required[caseId]))throw Error('Selección de herramientas no válida');return list;}
