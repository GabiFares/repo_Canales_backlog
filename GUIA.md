# Guía

Mapa para construir. No es una decisión cerrada: si el otro equipo cambia un nombre o un paso, se sigue el contrato de la API.

## Qué arma este repo

| En los diagramas | Acá |
| --- | --- |
| Bot de Teams | `teams-bot` |
| Panel de P&C | `dashboard-frontend` |
| Chat para probar en local | `teams-local`, lo levanta Docker |
| Cliente de la API | `teams-bot/src/services` y el servicio HTTP del panel, cuando exista el OpenAPI |
| Manifiesto e íconos de la app | todavía no está |

La API, la ingesta, el agente, Postgres, Gemini, Entra y Langfuse los arma GenAI. Este repo llama esa API y muestra lo que devuelve.

![Arquitectura](docs/diagramas/arquitectura.png)

![Carpetas de los dos repos](docs/diagramas/repos.png)

## Cuando alguien pregunta

1. Escribe en Teams. El bot manda la pregunta a `POST /chat` con el token.
2. La API contesta en stream: texto, citas, o un «no sé» si no hay evidencia.
3. El bot lo muestra en vivo, con la etiqueta de IA, las citas y una forma de marcar si sirvió.
4. Si pide hablar con una persona, el bot muestra el borrador y pregunta «¿lo envío?». Con un sí, el caso queda confirmado.

Si no hay respuesta, la derivación es a un área con su email, o a P&C. El bot no inicia el trámite en Workday.

![Pregunta](docs/diagramas/pregunta.png)

## Cuando P&C carga una guía

1. El panel manda el archivo y los perfiles.
2. La API valida que sea P&C, guarda el original y responde «recibido».
3. El indexado lo hace GenAI en segundo plano.
4. El panel muestra la versión cuando entra en el listado.

Desde el mismo panel, P&C reemplaza, da de baja y administra quién puede ver cada guía. El alcance es todas las filiales.

![Carga de una guía](docs/diagramas/carga.png)
