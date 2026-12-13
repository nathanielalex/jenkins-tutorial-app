import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import App from "./App";

describe("App", () => {
  it("displays the Jenkins learning link", () => {
    render(<App />);
    const link = screen.getByRole("link", { name: /learn jenkins on udemy/i });
    expect(link).toBeVisible();
    expect(link).toHaveAttribute("href", "https://example.com");
  });

  it("displays the application version correctly", () => {
    const expectedVersion = import.meta.env.VITE_APP_VERSION || "1";
    render(<App />);
    const version = screen.getByText(`Application version: ${expectedVersion}`);
    expect(version).toBeVisible();
  });
});
