import { describe, expect, it } from "vitest";
import { isLanguage, LANGUAGES, translate, type Language } from "@/lib/i18n";

describe("language settings", () => {
  it("offers English, Japanese, Simplified Chinese, Korean and Spanish", () => {
    expect(LANGUAGES.map(({ value }) => value)).toEqual(["en", "ja", "zh", "ko", "es"]);
    expect(LANGUAGES.find(({ value }) => value === "zh")?.locale).toBe("zh-CN");
  });

  it("accepts only supported persisted language values", () => {
    expect(isLanguage("ja")).toBe(true);
    expect(isLanguage("fr")).toBe(false);
  });

  it("translates shared navigation into every selected language", () => {
    const expected: Record<Language, string> = { en: "Discover", ja: "見つける", zh: "发现", ko: "탐색", es: "Descubrir" };
    for (const language of LANGUAGES) expect(translate(language.value, "Discover")).toBe(expected[language.value]);
  });

  it("fills dynamic messages without leaving template tokens", () => {
    expect(translate("es", "{spots} spots left · {going} going", { spots: 2, going: 5 })).toBe("Quedan 2 plazas · 5 asisten");
    expect(translate("ja", "Team: {name}", { name: "Pink Practice" })).toBe("チーム：Pink Practice");
  });

  it("keeps the English message as the key and default", () => {
    expect(translate("en", "Settings")).toBe("Settings");
  });
});
