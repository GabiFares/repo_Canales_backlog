import { afterEach, describe, expect, test, vi } from "vitest";

describe("dashboardTitle", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.resetModules();
  });

  test("usa hola mundo cuando no hay variable", async () => {
    vi.stubEnv("VITE_DASHBOARD_TITLE", undefined);
    const { dashboardTitle } = await import("./env.js");
    expect(dashboardTitle()).toBe("Hola mundo");
  });

  test("usa el título configurado", async () => {
    vi.stubEnv("VITE_DASHBOARD_TITLE", "Panel");
    const { dashboardTitle } = await import("./env.js");
    expect(dashboardTitle()).toBe("Panel");
  });

  test("ignora un título vacío", async () => {
    vi.stubEnv("VITE_DASHBOARD_TITLE", "   ");
    const { dashboardTitle } = await import("./env.js");
    expect(dashboardTitle()).toBe("Hola mundo");
  });
});
