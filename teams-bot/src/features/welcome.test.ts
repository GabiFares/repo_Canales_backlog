import assert from "node:assert/strict";
import { describe, test } from "node:test";
import { welcomeMessage } from "./welcome.js";

describe("welcomeMessage", () => {
  test("se presenta y dice qué hace", () => {
    assert.match(welcomeMessage(), /bot de Teams/);
    assert.match(welcomeMessage(), /te lo devuelvo/);
  });
});
