# Fresvino · Procurement OS — By Daniela
Versión 2.0 | Prototipo académico de gerencia de adquisiciones. Fresvino se usa exclusivamente como caso documental; las herramientas de adquisición simulan recursos académicos no restringidos. No compra, negocia ni autoriza operaciones reales.

## Publicación en 3 pasos (GitHub → Netlify)
1. Descomprime este ZIP y sube **todo su contenido** a la raíz de un repositorio GitHub. Conserva `public/`, `netlify/`, `netlify.toml`, `package.json`, `tests/` y README. No actives GitHub Pages: GitHub será el repositorio.
2. En https://app.netlify.com/ selecciona Add new project → Import an existing project → GitHub. Autoriza el repositorio. Deja la rama `main`, el directorio base vacío, sin comando de compilación y `public` como directorio de publicación (netlify.toml lo declara). Selecciona Deploy. Las funciones están en `netlify/functions`.
3. Abre la URL de producción `.netlify.app` que Netlify genere. En Copiloto / Prompt Lab elige GPT-4.1 mini, pulsa Comprobar conexión y después Consultar LLM en vivo. No se requiere una clave personal de OpenAI ni introducir un endpoint. Si no detecta el gateway, comprueba que el equipo esté en plan basado en créditos, AI Features esté activo y que exista un despliegue de producción; vuelve a desplegar si es necesario. El estado configurado solo verifica variables; una respuesta real verifica inferencia. Si falla, revisa logs de Functions y créditos. Comparte la URL con el profesor después de probarla.

## Consumo y acceso
Netlify inyecta las variables de proveedor y URL en las funciones del servidor; no las pongas en GitHub. El consumo de IA se factura en créditos de Netlify, no en ChatGPT Plus. El responsable autorizado debe revisar el saldo y evitar recargas inesperadas. Cada llamada genera una respuesta corta; no se ejecutan consultas automáticamente al cargar. Se incluye rateLimit de 10 solicitudes/minuto por IP/dominio (verificar disponibilidad y aplicación en el plan). No es una garantía de cuota global. Si deseas restringir el acceso al LLM, configura la variable de entorno `DEMO_CODE` en Netlify (solo servidor), vuelve a desplegar y comparte el código por separado con el docente. No es una clave API. La página estática y la documentación resumida son públicas; no incluyas documentos privados ni datos personales. El modo local siempre funciona sin API.

## Demostración
- Panel: presupuesto de referencia $269.719 COP frente al presupuesto ficticio de matriz $105.000 COP.
- Planificar: cambia P01 de 25.000 a 30.000; total esperado 110.000. Registrar hacer/comprar.
- Ejecutar: comparar alternativas ficticias (B = 88/100 con pesos iniciales). Cambiar pesos y guardar decisión.
- Administrar: registrar gasto ficticio; Cierre: marcar evidencias simuladas, sin afirmar cierre real de Fresvino.
- Copiloto: selecciona C01 y V1; consulta GPT. Repite V2 y V3. Repite V3 para medir consistencia y, si hay créditos, cambia a Gemini o Claude. Solo casos guiados (6), 3 versiones (18 prompts); no es chat abierto. Las consultas usan los prompts predefinidos del servidor y reglas de alcance comunes. No se envían matrices editadas ni datos personales. El lote de 18 prompts es local y no consume IA.
- Validación: ejecuta las 13 pruebas del motor, revisa manualmente respuestas contra la conclusión esperada, fuentes y límites. No contar respuestas locales o fixtures como generativas. Exporta el JSON y captura las respuestas reales de producción para completar la evidencia del informe.
- Auditoría: exporta matriz CSV y respaldo JSON. Los datos son propios de cada navegador y no están sincronizados; no hay recuperación desde la UI ni registro inmutable.

## Verificación técnica
`npm test` (Node 22) ejecuta 12 pruebas del handler con respuestas simuladas; no consume API. `tests/test_browser.py` es una prueba Playwright del HTML con doble de almacenamiento y transporte; requiere Python, Playwright y Chromium (ajustar ejecutable si cambia). El código no ha sido publicado en una cuenta Netlify desde este entorno. Prueba de inferencia, rate limit efectivo y persistencia en origen desplegado pendientes.

## Referencias
- Juan Carlos Aldana B., Gestión de las adquisiciones, diapositivas 4–5, 7–9, 11–13, 16–17.
- Tercera entrega Fresvino, pp. 3–10. Evaluación Final GGP, pp. 12–13.
- Netlify AI Gateway: https://docs.netlify.com/build/ai-gateway/overview/
- Netlify Functions: https://docs.netlify.com/build/functions/get-started/
- Rate limiting: https://docs.netlify.com/manage/security/secure-access-to-sites/rate-limiting/
