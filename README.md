# Chatbot canales

Base para arrancar. Docker es uno solo, en esta carpeta.

```bash
docker compose up --build
```

| Qué | Dónde | Ahora |
| --- | --- | --- |
| Chat que imita Teams | http://127.0.0.1:56150 | Abre y habla con el bot |
| Bot de Teams | `teams-bot` | Saluda y devuelve el texto. Se sigue en `src/features` |
| Panel web | `dashboard-frontend` en http://127.0.0.1:5173 | Dice «Hola mundo» |

`teams-local` no tiene código. El chat de esa dirección lo instala Docker.

Para escribir código, el panel sigue `dashboard-frontend/AGENTS.md` y el bot sigue `teams-bot/AGENTS.md`. El mapa de qué se construye está en `GUIA.md`.

La API, el RAG y los agentes los hace otro equipo. Este repo no los incluye. Cuando existan, el bot los llama desde `teams-bot/src/services` y el panel desde `dashboard-frontend`.

Para bajar todo: `docker compose down`.
