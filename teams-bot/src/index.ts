import { App } from "@microsoft/teams.apps";
import { allowUnauthenticatedRequests, port } from "./config/env.js";
import { registerHandlers } from "./handlers.js";

const app = new App({
  dangerouslyAllowUnauthenticatedRequests: allowUnauthenticatedRequests(),
});

registerHandlers(app);

app.start(port()).catch((error: unknown) => {
  console.error(error);
  process.exit(1);
});
