# Fresvino Agro Intelligence · By Daniela · V6

Laboratorio académico de gerencia de adquisiciones y análisis documental. Conserva mercado (índices ficticios), acuerdos ficticios y observaciones de calidad. No realiza compras ni certifica aptitud. Los ejemplos de cálculo de compras se limitan a materiales académicos.

## Publicación
1. Descomprime y reemplaza el contenido del repositorio local, conservando `.git`.
2. Ejecuta `git add -A`, `git commit -m "Fresvino V6 - agente y laboratorio"`, `git push origin main`.
3. Netlify publica `public` y despliega `netlify/functions/agente.mjs` según `netlify.toml`.
4. Verifica AI Gateway desde el sitio y ejecuta una prueba real. No introduzcas claves en el HTML. Puedes configurar DEMO_CODE en el servidor para limitar el acceso a consultas; el límite por IP también está configurado. El saldo oficial se consulta en Netlify.

## Demostración
- Mercado: modifica una situación, interpreta índices ficticios, no cotizaciones.
- Acuerdos: marca evidencias de registros ficticios y contrasta con clave.
- Calidad: compara magulladura, alerta e incertidumbre; no determina aptitud.
- Laboratorio: dos fases documentales, ejemplo de hacer/comprar de impresión académica, matriz de seis columnas, ponderaciones y seis pruebas de estrés.
- Agente: V1 y V2 reciben evidencia directa; V3 usa el modelo para seleccionar 1–3 herramientas de un catálogo controlado y valida que incluya la herramienta central. El servidor obtiene los resultados deterministas y solicita una explicación. Si la selección falla, no se simula éxito. El historial guarda prompts, trazas y revisión humana. V3 requiere dos llamadas; el costo estimado suma las dos cuando hay métricas disponibles.
- Validación: usa mismo caso, escenario y modelo para V1/V2/V3. No atribuyas diferencias exclusivamente al prompt: V3 también cambia la arquitectura. Repite y exporta JSON. La tabla muestra solo registros guardados en este navegador.

## Pruebas
`npm test` (Node 22): 25 pruebas locales con transporte simulado. `python tests/test_browser.py`: 20 pruebas con Chromium y sustitutos de fetch/localStorage. No demuestran inferencia real ni disponibilidad de proveedores. Los créditos son estimados, no saldo de cuenta; las solicitudes fallidas no se incluyen.
