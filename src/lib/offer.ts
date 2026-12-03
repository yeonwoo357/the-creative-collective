export const ONBOARDING_DISCOUNT_CODE = "LOCKEDIN";

/** The prototype offers the same welcome code for every valid email domain. */
export function discountCodeForEmail(email: string): string | null {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) ? ONBOARDING_DISCOUNT_CODE : null;
}
