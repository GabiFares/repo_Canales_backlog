import { render, screen } from "@testing-library/react";
import { describe, expect, test } from "vitest";
import App from "./App.jsx";

describe("App", () => {
  test("muestra hola mundo", () => {
    render(<App />);
    expect(screen.getByRole("heading", { name: "Hola mundo" })).toBeInTheDocument();
  });
});
