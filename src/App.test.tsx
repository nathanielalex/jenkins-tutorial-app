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
    render(<App />);
    const version = screen.getByText("Application version: 1");
    expect(version).toBeVisible();
  });
});
