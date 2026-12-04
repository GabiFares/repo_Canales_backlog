# Dashboard frontend

Panel de gestión. Por ahora la pantalla dice «Hola mundo».

Está armado con React, Vite y Vitest. El título sale de `VITE_DASHBOARD_TITLE` (`.env.example`). Si no está definida, también dice «Hola mundo».

## Dónde va cada cosa

```text
src/
  main.jsx          arranque de React
  app/              App, que arma la pantalla
  pages/            una carpeta por pantalla
  features/         una carpeta por área del panel (gestión, login, subida de archivos)
  components/       piezas de interfaz que se reutilizan
  hooks/            hooks compartidos
  services/         llamadas a la API
  config/           variables de entorno y configuración
  styles/           estilos globales
  test/             setup de Vitest
```

Una pantalla vive en `pages`. Si esa pantalla crece, su lógica de negocio va a `features`. Las llamadas HTTP van a `services`. Los criterios para escribir código están en `AGENTS.md`.

## En la máquina

```bash
cd dashboard-frontend
npm install
npm test
npm run lint
npm run dev
```

El dev server queda en http://127.0.0.1:5173.

## Con el Docker del repo

Desde la raíz de `reto-xmas-2026-megalabs-chatbot-canales`:

```bash
docker compose up --build
```

El panel queda en http://127.0.0.1:5173, junto con el chat de Teams.
