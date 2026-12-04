import { App } from "@microsoft/teams.apps";
import { messageReply } from "./features/message.js";
import { welcomeMessage } from "./features/welcome.js";

export function registerHandlers(app: App): void {
  app.on("install.add", async ({ send }) => {
    await send(welcomeMessage());
  });

  app.on("message", async ({ activity, reply }) => {
    await reply(messageReply(activity.text));
  });
}
