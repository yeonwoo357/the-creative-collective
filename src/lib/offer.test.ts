import { describe, expect, it } from "vitest";
import { discountCodeForEmail, ONBOARDING_DISCOUNT_CODE } from "@/lib/offer";

describe("onboarding welcome offer", () => {
  it("gives the 10% code to NAMED Collective and other email domains", () => {
    expect(ONBOARDING_DISCOUNT_CODE).toBe("LOCKEDIN");
    expect(discountCodeForEmail("hello@namedcollective.com")).toBe("LOCKEDIN");
    expect(discountCodeForEmail("creative@gmail.com")).toBe("LOCKEDIN");
    expect(discountCodeForEmail("maker@arts.ac.uk")).toBe("LOCKEDIN");
  });

  it("does not reveal a code without a valid email", () => {
    expect(discountCodeForEmail("")).toBeNull();
    expect(discountCodeForEmail("not-an-email")).toBeNull();
  });
});
