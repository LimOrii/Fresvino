# Fresvino Agro Intelligence · V7.2
Prototipo académico de gerencia de adquisiciones. Datos ficticios, no ejecuta operaciones comerciales ni producción de bebidas. Los ejercicios de fruta fresca son balances documentales y la matriz monetaria es de materiales académicos. No acredita inocuidad ni solvencia.

## Actualización
Extrae el ZIP en una carpeta temporal y copia su contenido sobre el repositorio local, conservando `.git`. Ejecuta `git add -A`, `git commit -m "Fresvino V7.2 - guía de evaluación"`, `git push origin main`. Netlify publica `public` y despliega `netlify/functions/agente.mjs`. No cambies variables existentes. Verifica conexión desde Agente IA; no guardes claves en el HTML. El saldo oficial está en Netlify. DEMO_CODE opcional limita acceso.

## Uso
- Mercado: índices ficticios base 100, no cotizaciones.
- Acuerdos: registro local editable de fincas y proveedores ficticios, fecha de fin, vendido e ingreso, útil declarado, descarte, pendiente y estado de evidencia. Máximo 12 filas. El lote editable tiene porcentajes manuales; temporada es una etiqueta. Referencias NTC/ISO con estado de revisión e iniciativas. Conserva contraste de evidencias original.
- Calidad: observaciones visuales y alertas; no determina aptitud.
- Laboratorio: matriz editable de materiales académicos, cantidades, unidades, COP por unidad, total, saldo y un criterio adicional renombrable; máximo 12 filas. Se conservan los ejemplos fijos de fases, hacer/comprar, ponderaciones y pruebas de estrés.
- Agente: 30 prompts (10 casos por 3 versiones). V3 selecciona 1–3 herramientas del catálogo y recibe sus resultados; no se envían nombres de fincas ni notas del registro. El historial y los datos se guardan localmente, no sincronizan. Exporta JSON como respaldo. No se incluyen precios reales ni predicciones de merma ni incentivos no verificados.
- Pruebas: `npm test` y `python tests/test_browser.py`. Transporte simulado; prueba de inferencia real pendiente en Netlify. Los créditos mostrados son estimados, no saldo oficial.

## V7.1 · R-MP1
Formulario inspirado en el HTML de Gemini: evidencias, probabilidad e impacto manuales, matriz 5×5, registro local y caso R01 (V1/V2/V3). Referencia documental: 12. Umbrales de ejemplo 1–7, 8–14, 15–25; no son umbrales validados. Se omiten predicciones automáticas de merma, cálculo de costo de aprovechamiento e incentivos no demostrados del HTML original. El balance de masas existente es independiente.

## V7.2 · Guía de evaluación de propuestas
Se explica cada paso y su propósito, los cuatro criterios, la escala de calificación, los pesos normalizados y el ejemplo de cálculo. Se conservan las notas ficticias, el motor de ponderación y el simulador R-MP1.
