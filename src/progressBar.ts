/**
 * Baut eine textuelle Progress-Bar für die VS Code Statusbar.
 * VS Code hat kein natives Statusbar-Progress-Widget – Unicode-Blöcke sind üblich.
 */

/**
 * Rendert eine Progress-Bar als String.
 *
 * @param ratio  Fortschritt von 0…1 (Werte außerhalb werden geklemmt)
 * @param width  Anzahl Zeichen der Bar
 * @returns z. B. "██████░░░░" bei 60 % und width=10
 */
export function renderProgressBar(ratio: number, width: number): string {
  const clamped = Math.min(1, Math.max(0, ratio));
  const filled = Math.round(clamped * width);
  const empty = Math.max(0, width - filled);
  return "█".repeat(filled) + "░".repeat(empty);
}

/**
 * Prozentwert 0…100, ganzzahlig gerundet.
 */
export function toPercent(ratio: number): number {
  return Math.round(Math.min(1, Math.max(0, ratio)) * 100);
}
