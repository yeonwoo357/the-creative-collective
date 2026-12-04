import { describe, expect, it } from "vitest";
import { ownsPreview, pinTapAction } from "./globe-preview";

describe("saved-profile globe selection", () => {
  it("previews a different saved person on the first touch", () => {
    expect(pinTapAction("onyx-reed", "mira-vale", false)).toBe("preview");
  });
  it("previews on first touch even when focus will select that pin", () => {
    expect(pinTapAction("nyx-calder", null, false)).toBe("preview");
  });
  it("opens the selected person on the second touch", () => {
    expect(pinTapAction("onyx-reed", "onyx-reed", false)).toBe("open");
  });
  it("keeps highlighted pin taps in the compact preview, even on repeated taps or mouse clicks", () => {
    expect(pinTapAction("onyx-reed", "onyx-reed", false, true)).toBe("preview");
    expect(pinTapAction("nyx-calder", "onyx-reed", true, true)).toBe("preview");
  });
  it("does not let an earlier camera completion replace the new person", () => {
    expect(ownsPreview("mira-vale", "nyx-calder")).toBe(false);
    expect(ownsPreview("nyx-calder", "nyx-calder")).toBe(true);
  });
});