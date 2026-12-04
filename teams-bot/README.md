# Teams bot

Bot de Teams con el [Teams SDK](https://learn.microsoft.com/en-us/microsoftteams/platform/agents-in-teams/quickstart-create-agent-teams-sdk). Escucha en el puerto 3978, en `/api/messages`.

Hoy devuelve el texto que recibe. El comportamiento nuevo entra en `src/features`. La llamada a la API de GenAI va en `src/services`. Los criterios para escribir ese código están en `AGENTS.md`.

En local no hay credenciales de Entra ID. `DANGEROUSLY_ALLOW_UNAUTHENTICATED_REQUESTS=true` deja pasar los mensajes del chat de `teams-local`. Ese valor queda solo para este entorno.

## Dónde va cada cosa

```text
src/
  index.ts          arranque: crea la app y escucha
  handlers.ts       conecta cada evento con una función
  config/           puerto y flags
  features/         un archivo por comportamiento (saludo, respuesta)
  services/         llamada a la API de GenAI
  cards/            Adaptive Cards
```

`handlers.ts` no arma el texto ni llama a la API. Eso vive en `features` y en `services`.

## En la máquina

```bash
cd teams-bot
npm install
npm test
npm run dev
```

## Con el Docker del repo

Desde la raíz de `reto-xmas-2026-megalabs-chatbot-canales`:

```bash
docker compose up --build
```

El chat queda en http://127.0.0.1:56150.
