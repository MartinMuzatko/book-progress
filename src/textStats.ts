/**
 * Reine Textstatistik – keine VS Code-Abhängigkeit.
 * So bleibt die Logik testbar und von der UI entkoppelt.
 */

export interface TextStats {
  /** Anzahl Wörter und Zahlen (Whitespace-getrennt; reine Sonderzeichen ignoriert). */
  words: number;
  /** Alle Zeichen inkl. Leerzeichen, Newlines und Sonderzeichen. */
  characters: number;
  /** Seitenanzahl = Wörter / Wörter-pro-Seite. */
  pages: number;
}

/**
 * Zählt Wörter und Zahlen: Whitespace-getrennte Tokens, die mindestens
 * einen Buchstaben oder eine Ziffer enthalten. Reine Sonderzeichen
 * (z. B. "-", "—", "…", "*") werden ignoriert.
 * Leere/whitespace-only Texte ergeben 0.
 */
export function countWords(text: string): number {
  const trimmed = text.trim();
  if (trimmed.length === 0) {
    return 0;
  }
  // Split an Whitespace; nur Tokens mit Buchstabe oder Ziffer zählen
  return trimmed.split(/\s+/).filter((token) => /[\p{L}\p{N}]/u.test(token))
    .length;
}

/**
 * Zählt jedes Zeichen im Text – inklusive Leerzeichen und Sonderzeichen.
 * Entspricht text.length (UTF-16 Code Units; für typische Buchtexte ausreichend).
 */
export function countCharacters(text: string): number {
  return text.length;
}

/**
 * Berechnet die Seitenanzahl aus Wortzahl und Wörter-pro-Seite.
 * Ergebnis als Gleitkommazahl; Anzeige rundet später.
 */
export function calculatePages(words: number, wordsPerPage: number): number {
  if (wordsPerPage <= 0) {
    return 0;
  }
  return words / wordsPerPage;
}

/**
 * Ermittelt alle Statistiken für einen Markdown-Text.
 */
export function analyzeText(text: string, wordsPerPage: number): TextStats {
  const words = countWords(text);
  return {
    words,
    characters: countCharacters(text),
    pages: calculatePages(words, wordsPerPage),
  };
}
