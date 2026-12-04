# Estándares

Cualquier agente que edite este repo sigue este archivo. Si la carpeta del archivo tiene su propio `AGENTS.md`, ese manda.

El mapa de qué se construye está en [GUIA.md](GUIA.md).

## Comandos

Desde la raíz:

```bash
docker compose up --build
docker compose down
```

Panel, en `dashboard-frontend`:

```bash
npm install
npm test
npm run lint
npm run build
```

Bot, en `teams-bot`:

```bash
npm install
npm test
npm run build
```

El chat local queda en http://127.0.0.1:56150 y el panel en http://127.0.0.1:5173.

Los MCP están en `.mcp.json`. Las claves no van en ese archivo: GitHub lee `GITHUB_PERSONAL_ACCESS_TOKEN` y Langfuse lee `LANGFUSE_PUBLIC_KEY`, `LANGFUSE_SECRET_KEY` y `LANGFUSE_BASE_URL` del entorno. Playwright se usa solo contra http://127.0.0.1:5173 y http://127.0.0.1:56150.

Hooks, una vez por máquina:

```bash
pip install pre-commit
git config core.hooksPath .githooks
```

## Antes de editar

- Hay un plan escrito antes de cambiar código.
- Un test no se modifica para que pase. Si falla, se arregla el código.
- `npm test` del proyecto tocado queda en verde antes de dar el cambio por listo. En el panel, también `npm run lint`.
- Ninguna dependencia nueva sin preguntar.
- Nunca datos reales de Megalabs, ni un `.env`. Los ejemplos viven en `.env.example`.

## Día a día

- Una rama corta por issue: `feat/12-subir-pdf`, `fix/31-cita-vacia`.
- Commits convencionales: `feat:`, `fix:`, `docs:`, `test:`, `chore:`.
- El pull request es chico, cierra el issue con `Closes #12` y queda en borrador hasta estar listo.
- Nadie aprueba su propio pull request. Quien aprueba lee los tests o los corre.
- Antes de pedir revisión, la rama está al día con `main` y el CI en verde.

## Carpetas

- `teams-bot`: el bot. Reglas en [teams-bot/AGENTS.md](teams-bot/AGENTS.md).
- `dashboard-frontend`: el panel de P&C. Reglas en [dashboard-frontend/AGENTS.md](dashboard-frontend/AGENTS.md).
- `teams-local`: no tiene código. El chat lo instala Docker.
- `docs/`: diagramas de la guía.
