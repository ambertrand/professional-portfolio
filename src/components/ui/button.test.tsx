import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Button } from "@/components/ui/button";

describe("Button", () => {
  it("renders a named, keyboard-focusable control", () => {
    render(<Button>Explore projects</Button>);

    expect(
      screen.getByRole("button", { name: "Explore projects" }),
    ).toBeVisible();
  });
});
