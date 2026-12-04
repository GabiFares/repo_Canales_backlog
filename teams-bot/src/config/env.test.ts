import assert from "node:assert/strict";
import { afterEach, describe, test } from "node:test";
import { allowUnauthenticatedRequests, port } from "./env.js";

const originalPort = process.env.PORT;
const originalAuth = process.env.DANGEROUSLY_ALLOW_UNAUTHENTICATED_REQUESTS;

afterEach(() => {
  restore("PORT", originalPort);
  restore("DANGEROUSLY_ALLOW_UNAUTHENTICATED_REQUESTS", originalAuth);
});

describe("port", () => {
  test("usa 3978 cuando no hay variable", () => {
    delete process.env.PORT;
    assert.equal(port(), 3978);
  });

  test("usa el puerto configurado", () => {
    process.env.PORT = "4000";
    assert.equal(port(), 4000);
  });

  test("ignora un puerto vacío o inválido", () => {
    process.env.PORT = "   ";
    assert.equal(port(), 3978);

    process.env.PORT = "abc";
    assert.equal(port(), 3978);
  });
});

describe("allowUnauthenticatedRequests", () => {
  test("solo es verdadero con el valor true", () => {
    delete process.env.DANGEROUSLY_ALLOW_UNAUTHENTICATED_REQUESTS;
    assert.equal(allowUnauthenticatedRequests(), false);

    process.env.DANGEROUSLY_ALLOW_UNAUTHENTICATED_REQUESTS = "true";
    assert.equal(allowUnauthenticatedRequests(), true);
  });
});

function restore(name: string, value: string | undefined): void {
  if (value === undefined) {
    delete process.env[name];
    return;
  }

  process.env[name] = value;
}
