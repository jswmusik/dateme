import { expect, test } from "vitest";
import { render, screen } from "@testing-library/react";
import Home from "../app/page";

test("home page renders the walking-skeleton heading", () => {
  render(<Home />);
  expect(
    screen.getByRole("heading", { level: 1, name: /Dating Platform/i })
  ).toBeDefined();
});
