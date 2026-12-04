import assert from "node:assert/strict";
import { describe, test } from "node:test";
import { messageReply } from "./message.js";

describe("messageReply", () => {
  test("devuelve el texto recibido", () => {
    assert.equal(messageReply("ping"), "Dijiste: ping");
  });

  test("recorta espacios", () => {
    assert.equal(messageReply("  ping  "), "Dijiste: ping");
  });

  test("responde si el mensaje viene vacío", () => {
    assert.equal(messageReply("   "), "Recibí un mensaje vacío.");
    assert.equal(messageReply(undefined), "Recibí un mensaje vacío.");
  });
});
