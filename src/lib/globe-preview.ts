/** Decide before focus changes selection: the first touch previews, the next opens. */
export function pinTapAction(id: string, selectedBeforeTap: string | null, mouse: boolean, docked = false): "open" | "preview" {
  if (docked) return "preview";
  return mouse || selectedBeforeTap === id ? "open" : "preview";
}

/** A delayed camera completion must never replace a newer selection. */
export function ownsPreview(id: string, selected: string | null): boolean {
  return id === selected;
}