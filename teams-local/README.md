# Teams local

Esta carpeta es el chat que imita Teams: el Microsoft 365 Agents Playground. El bot que le responde está en `teams-bot`.

Docker es uno solo, en la raíz del repo. Desde ahí:

```bash
cd reto-xmas-2026-megalabs-chatbot-canales
docker compose up --build
```

Abrí `http://127.0.0.1:56150`. Al entrar, el bot saluda. Cada mensaje vuelve como `Dijiste: ...`.

Para salir: `Ctrl+C` y, si hace falta, `docker compose down`.
