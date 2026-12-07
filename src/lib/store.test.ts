import { afterEach, expect, it, vi } from "vitest";
import { ONBOARDING_KEY, writeLocal, type Onboarding } from "./store";

afterEach(() => vi.unstubAllGlobals());

it("persists Both as an onboarding intent", () => {
  const values = new Map<string, string>();
  vi.stubGlobal("localStorage", { setItem: (key: string, value: string) => values.set(key, value) });
  vi.stubGlobal("window", { dispatchEvent: vi.fn() });
  vi.stubGlobal("CustomEvent", class { constructor(public type: string) {} });
  const onboarding: Onboarding = { name: "Alex", email: "alex@example.com", location: "London", intent: "both", done: true };
  expect(writeLocal(ONBOARDING_KEY, onboarding)).toBe(true);
  expect(JSON.parse(values.get(ONBOARDING_KEY) ?? "null")?.intent).toBe("both");
});