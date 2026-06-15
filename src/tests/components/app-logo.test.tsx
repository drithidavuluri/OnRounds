import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { AppLogo } from "@/components/layout/app-logo";

describe("AppLogo", () => {
  it("renders the brand name", () => {
    render(<AppLogo />);
    expect(screen.getByText("OnRounds")).toBeInTheDocument();
  });

  it("renders with sm size", () => {
    render(<AppLogo size="sm" />);
    expect(screen.getByText("OnRounds")).toBeInTheDocument();
  });
});
