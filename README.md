# Fresvino · Agro Intelligence — By Daniela

Versión 3.0. Laboratorio académico de gerencia de adquisiciones, con cuatro pantallas guiadas: Mercado, Acuerdos, Calidad y Agente IA. Los ejercicios son ficticios y se circunscriben a alimentación no alcohólica; el caso Fresvino es una referencia documental. No incluye cotizaciones reales, contratación, compras ni certificación sanitaria.

## Actualizar el repositorio existente
1. Descomprime el ZIP en una carpeta temporal. Copia su contenido a tu carpeta de trabajo Fresvino, reemplazando los archivos existentes. Conserva `.git`. No copies este ZIP dentro del repositorio.
2. Abre PowerShell en esa carpeta. Ejecuta `git add .`, `git commit -m "Agro Intelligence v3"`, `git push origin main`.
3. Netlify vuelve a desplegar si el repositorio está vinculado y el despliegue continuo activo. Conserva `public` como directorio de publicación y `netlify/functions` como directorio de funciones. No requiere un comando de build.
4. Abre el sitio, selecciona Agente IA y pulsa Comprobar conexión. Luego consulta un caso. AI Gateway debe estar habilitado en el equipo y disponer de créditos; no se garantiza que esté activo hasta comprobar el despliegue.

## Datos y funcionamiento
- `public/datos/conocimiento.json`: referencias y casos ficticios. `public/datos/prompts.json`: seis casos y tres versiones. El HTML contiene copias embebidas para funcionar también al abrirlo localmente; si cambias estos datos, actualiza las copias en el HTML.
- El historial se guarda en localStorage por navegador; se puede descargar en JSON. No se envía el historial ni se sincroniza entre usuarios.
- `/api/agente` recibe exclusivamente identificadores de casos, versiones y modelos autorizados. La función usa las variables inyectadas por AI Gateway. No hay claves en el HTML. GET informa de presencia de variables; POST prueba la inferencia. El código de demostración opcional `DEMO_CODE` se configura como variable de entorno en Netlify, no en GitHub. La función incluye un límite de solicitudes; verificar su aplicación en el despliegue. No publicar datos privados.
- La referencia local no es IA generativa. El mock de transporte y las pruebas de proveedor tampoco son resultados reales.

## Evaluación
`npm test` con Node 22 ejecuta 12 pruebas simuladas del backend. `python tests/test_browser.py` requiere Playwright y Chromium; el script usa set_content, sustitutos de almacenamiento y fetch por restricciones del entorno de prueba. Se verificaron 14 condiciones de interfaz. El uso real de IA requiere comprobación desde Netlify. Para validar, repetir las versiones V1/V2/V3 del mismo caso, revisar contra el criterio y guardar/exportar el historial.

## Referencias
- Juan Carlos Aldana B., Gestión de las Adquisiciones, pp. 4–7, 13, 16–17.
- Tercera entrega Fresvino, pp. 3, 6–7, 8–9.
- Evaluación Final, GGP, pp. 4, 12–13.
- DANE, SIPSA (referencia metodológica, no fuente de los números ficticios).
- https://docs.netlify.com/build/ai-gateway/overview/
