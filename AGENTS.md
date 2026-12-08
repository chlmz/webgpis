# Instrucciones para los agentes del proyecto

Lee y conserva las instrucciones vigentes de `.claude/CLAUDE.md` y `README.md`. Este archivo añade reglas para la entrega de quien actúe en el proyecto. El reparto de responsabilidades documentales está en `README.md`, sección «Cómo mantener este README», y se aplica a cualquier plataforma según el encargo.

## Entrega al finalizar cada tarea

La respuesta final debe ser un resumen técnico autocontenido, comprensible sin abrir archivos locales, e incluir:

- **Qué y por qué:** resultado, cambios concretos y motivo; indica también si no hubo cambios.
- **Versión exacta:** repositorio `owner/repo`, rama y SHA completo del commit final o inspeccionado. Distingue cambios sin commit o sin publicar; no inventes un SHA.
- **Pruebas:** comandos o comprobaciones realmente ejecutados, entorno (sistema operativo, herramientas/versiones relevantes) y resultado `PASS` o `FAIL`; usa `SKIP` con motivo para lo no ejecutado. Incluye recuentos si existen. Separa ejecuciones de esta tarea de evidencia previa, y pruebas sintéticas, mocks o emulación de pruebas reales en el entorno objetivo; ninguna simulación demuestra validación real.
- **Riesgos y pendientes:** limitaciones, fallos, bloqueos, verificaciones faltantes y siguiente paso; aclara qué está propuesto, pendiente de revisión o efectivamente aplicado.
- **Evidencia GitHub:** enlaza el commit y PR, cuando existan; usa enlaces permanentes a archivos con `blob/<SHA>/...` y líneas, y a runs/jobs/artifacts por ID, indicando el SHA probado. No dependas exclusivamente de rutas `/workspace` u otros enlaces locales. Si la evidencia no está disponible en GitHub, dilo e incluye su contenido esencial saneado en la respuesta, sin inventar enlaces ni resultados.
- **Confidencialidad:** no expongas secretos, datos de participantes ni detalles internos en texto, logs, enlaces o metadatos. Este contrato no autoriza publicar evidencia privada en GitHub.

La entrega va en la respuesta. Cuando actúes como implementador, aporta evidencia para la revisión independiente. El agente de gobernanza documental mantiene README, historia y bitácoras tras contrastar esa evidencia. No actualices esos registros automáticamente en el papel de implementador. Tampoco crees agentes ni cambies automatizaciones o schedules por este contrato.
