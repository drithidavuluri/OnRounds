import { describe, it, expect } from "vitest";
import { slugify, formatRelativeTime, getInitials, truncate } from "@/lib/utils";

describe("slugify", () => {
  it("lowercases and replaces spaces with dashes", () => {
    expect(slugify("Dr Arjun Sharma")).toBe("dr-arjun-sharma");
  });

  it("removes special characters", () => {
    expect(slugify("Dr. Priya Nair!")).toBe("dr-priya-nair");
  });

  it("collapses multiple dashes", () => {
    expect(slugify("hello  world")).toBe("hello-world");
  });
});

describe("getInitials", () => {
  it("returns two initials for full name", () => {
    expect(getInitials("Arjun Sharma")).toBe("AS");
  });

  it("returns one initial for single name", () => {
    expect(getInitials("Apollo")).toBe("A");
  });

  it("only takes first two words", () => {
    expect(getInitials("Dr Arjun Kumar Sharma")).toBe("DA");
  });
});

describe("truncate", () => {
  it("returns text unchanged if under limit", () => {
    expect(truncate("hello", 10)).toBe("hello");
  });

  it("truncates and adds ellipsis", () => {
    expect(truncate("hello world", 5)).toBe("hello…");
  });
});

describe("formatRelativeTime", () => {
  it("returns 'Just now' for very recent dates", () => {
    const now = new Date();
    expect(formatRelativeTime(now.toISOString())).toBe("Just now");
  });

  it("returns minutes ago", () => {
    const d = new Date(Date.now() - 5 * 60 * 1000);
    expect(formatRelativeTime(d.toISOString())).toBe("5m ago");
  });

  it("returns hours ago", () => {
    const d = new Date(Date.now() - 3 * 60 * 60 * 1000);
    expect(formatRelativeTime(d.toISOString())).toBe("3h ago");
  });
});
