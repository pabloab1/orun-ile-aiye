const introScrollKeys = new Set(["ArrowDown", "ArrowUp", "PageDown", "PageUp", "Home", "End", " "]);

export function isIntroScrollKey(key: string) {
  return introScrollKeys.has(key);
}
