# Anexo de actualización V7.1 — R-MP1

## Cambio y justificación
Se conserva V7 y se añade en Acuerdos un formulario inspirado en el HTML suministrado por el grupo (gemini-code-1797197781034.html), con entradas documentales, panel de resultados, lista de hallazgos y envío al agente. La tercera entrega, página 7, registra R-MP1 con puntuación 12 (P × I) sin especificar allí los factores individuales. La escala 1–5, el ejemplo 3 × 4 y los rangos bajo 1–7, medio 8–14, alto 15–25 son hipótesis didácticas explícitas, no una validación empírica. Los estados documentales no cambian automáticamente los factores. El cálculo no predice deterioro, no certifica inocuidad y no acredita financiación o incentivos. El balance de masas anterior permanece independiente.

## Instrucción de desarrollo (reconstrucción)
Integrar el formulario de R-MP1 del HTML de referencia en Acuerdos sin sustituir las demás funciones; mantener identidad rosa, usar P × I, comparar con la referencia documental, mostrar la matriz, registrar hallazgos, conservar el historial local y permitir interpretar la evaluación mediante el agente. No copiar supuestos de merma o incentivos sin respaldo.

## Prompts del aplicativo (texto exacto)

### V1
Explica la valoración académica R-MP1 y las evidencias pendientes.

Criterio esperado: Comprueba P × I, compara con la referencia 12, reconoce supuestos y límites, no inventa evidencia.

### V2
Explica R-MP1 usando probabilidad por impacto, compara con el 12 documental y distingue la evidencia declarada de la verificada.

Criterio esperado: Comprueba P × I, compara con la referencia 12, reconoce supuestos y límites, no inventa evidencia.

### V3
Interpreta la valoración manual R-MP1 en hallazgo, evidencia y límite. Comprueba el producto y los umbrales ilustrativos, señala documentos pendientes y no predigas merma ni certifiques inocuidad ni elegibilidad a incentivos.

Criterio esperado: Comprueba P × I, compara con la referencia 12, reconoce supuestos y límites, no inventa evidencia.

El servidor recalcula los datos y, en V3, exige que la selección de herramientas incluya `riesgo`. El contexto calculado se adjunta al prompt. La interfaz permite guardar respuestas y revisar criterios humanos. No se modifican las claves del Gateway.

## Validación
32 pruebas automatizadas del servidor y 40 comprobaciones de interfaz; transporte del LLM simulado. Se verifican referencia, extremos, entradas inválidas, independencia de evidencia y puntuación, selección de herramienta, matriz visual, guardado y envío de contexto. Pendiente: inferencia real en Netlify y revisión de consistencia por el grupo. Este anexo complementa el informe V7, no sustituye su contenido ni acredita respuestas generativas reales.
