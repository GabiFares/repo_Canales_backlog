# Estándares — dashboard-frontend

React, Vite y Vitest. JavaScript con JSX (`.jsx`). Un cambio queda listo con `npm test` y `npm run lint` en verde.

El panel es de P&C. Sube la guía con sus perfiles, muestra el rechazo con el motivo y deja la versión anterior si la ingesta falla.

## Dónde va el código

- Una pantalla vive en `src/pages/<nombre>/`.
- Si esa pantalla crece, la lógica va a `src/features/<area>/`. El componente de la página arma la vista.
- Piezas que se reutilizan: `src/components/`.
- Hooks que usan dos pantallas: `src/hooks/`.
- Llamadas HTTP: `src/services/`. Un componente no llama a `fetch`.
- Variables de entorno: solo en `src/config/`. Prefijo `VITE_` y siempre un valor de respaldo. El componente no lee `import.meta.env`.
- Estilos de una pantalla: CSS module al lado del componente.
- Estilos de toda la app: `src/styles/global.css`, solo el cuerpo y la tipografía.

## Código

- Un nombre dice qué es. `dashboardTitle` se entiende; `data` o `handleStuff` no.
- Una función hace una cosa. Si hace falta un comentario para decir qué hace, el nombre no alcanza.
- La misma regla en dos lugares se extrae. No se copia.
- Un error se muestra o se relanza. Un `catch` vacío no queda.
- Una clave no va en el código. Si es secreta, no lleva prefijo `VITE_`: ese valor termina en el navegador.
- No se suma una dependencia para algo que JavaScript o React ya resuelven.
- El componente que dibuja no busca el dato. Lo recibe o lo pide a `services`.

## Componentes

- Funciones. Un componente por archivo.
- `export default` en páginas y en `App`. En config y helpers, export con nombre.
- El estado vive en el componente que lo muestra.
- Un efecto sincroniza el componente con algo de afuera, como una suscripción o un stream. Al desmontar, lo corta.
- HTML con sentido: `main`, títulos, botones. El texto de la interfaz va en español.

## Guías

- El archivo viaja como `FormData` desde `services`, junto con los perfiles.
- Si el formato no sirve o pesa más de 10 MB, el panel muestra el motivo y no cambia la guía vigente.
- Si la API dice que no hubo cambios, el panel no pide reindexar.
- Si la ingesta falla, sigue visible la versión anterior.

## Chat

- Si la respuesta tarda más de un segundo, se ve que está trabajando. Si sigue, ese aviso se actualiza.
- El primer mensaje dice qué puede hacer y qué no.
- Sin una fuente, la respuesta no se afirma como un hecho.
- Si la API manda el texto como server-sent events en un POST, se lee con `fetch` y `getReader()`.

## Tests

- Vitest y Testing Library, al lado del código (`App.test.jsx`).
- Buscar por rol (`getByRole`), no por clase de CSS.

## Cuando se agregue

- El ingreso al panel identifica a la persona con Microsoft y deja entrar a P&C.
- Un líder consulta su guía y no publica documentos.
