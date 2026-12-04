# Estándares — teams-bot

TypeScript estricto y módulos ESM. Los imports de archivos propios llevan extensión `.js`. Se usa `@microsoft/teams.apps` (Teams SDK v2). Un cambio queda listo con `npm test` y `npm run build` en verde.

El bot no decide el perfil, los permisos ni si hay evidencia. Muestra el stream, las citas y la pausa de «¿lo envío?».

## Dónde va el código

- `src/index.ts` crea la app, registra los handlers y escucha el puerto.
- `src/handlers.ts` conecta cada evento con una función. No decide el texto ni llama a la API.
- Un comportamiento vive en `src/features/<nombre>.ts`. Hoy están el saludo y la respuesta.
- La llamada a la API de GenAI va en `src/services/`. Un handler no llama a `fetch`.
- Una Adaptive Card vive en `src/cards/`.
- El puerto y los flags salen de `src/config/`. El resto del código no lee `process.env`.

## Código

- Un nombre dice qué es. Una función hace una cosa.
- La misma regla en dos lugares se extrae. No se copia.
- Si responder falla, se registra el error y la persona recibe una frase corta. El proceso no se corta en silencio.
- En el log no va el texto completo del usuario ni un token.
- Una clave no va en el código.
- No se suma otra librería de bots. El canal es `@microsoft/teams.apps`.

## Mensajes

- Los textos que ve la persona van en español.
- En `message`, responder con `reply`. En `install.add`, con `send`.
- Recortar el texto. Un mensaje vacío también recibe respuesta.
- El primer mensaje dice qué puede hacer el bot y qué no.
- Si la respuesta tarda más de un segundo, el bot manda un aviso de progreso y lo actualiza hasta tener la respuesta. El chat no queda mudo.
- Una respuesta generada lleva la etiqueta de IA. Si hay una fuente, cita esa fuente. La persona puede marcar si le sirvió.
- Un resultado con opciones, una lista o una confirmación va en una Adaptive Card.
- Sin fuente, el bot dice que no tiene el dato y ofrece la derivación. No inicia el trámite en Workday.
- Si piden hablar con una persona, muestra el borrador y pregunta «¿lo envío?».

## Tests

- El runner de Node, al lado del código: `message.test.ts`.
- Prueban la función, no el servidor.

## Local

- El puerto sale de `PORT`. Si no está o no sirve, es `3978`.
- El chat de prueba es el de la raíz, en el puerto 56150.
- `DANGEROUSLY_ALLOW_UNAUTHENTICATED_REQUESTS=true` queda solo en ese chat local.
- Para saber quién pregunta, el bot usa el SSO de Entra ID. En local ese dato no está.

## Ejemplo

El handler solo entrega lo que decide `features`:

```ts
app.on("message", async ({ activity, reply }) => {
  await reply(messageReply(activity.text));
});
```
