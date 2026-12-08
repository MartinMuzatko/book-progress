import * as vscode from "vscode";

/** Konfiguration der Extension (entspricht den Settings unter bookProgress.*). */
export interface BookProgressConfig {
  /** Wörter pro Buchseite (Standard: 400). */
  wordsPerPage: number;
  /** Zielseitenanzahl (Standard: 300). */
  targetPages: number;
  /**
   * Abgeleitete Zielwortanzahl = targetPages × wordsPerPage.
   * Nicht als Setting konfigurierbar.
   */
  targetWords: number;
  /** Zeichenbreite der Progress-Bar in der Statusbar. */
  progressBarWidth: number;
}

/**
 * Liest die aktuellen Workspace-/User-Einstellungen.
 * Zielwörter werden aus Zielseiten × Wörter-pro-Seite berechnet.
 */
export function getConfig(): BookProgressConfig {
  const cfg = vscode.workspace.getConfiguration("bookProgress");

  const wordsPerPage = Math.max(1, cfg.get<number>("wordsPerPage", 400));
  const targetPages = Math.max(1, cfg.get<number>("targetPages", 300));

  return {
    wordsPerPage,
    targetPages,
    targetWords: targetPages * wordsPerPage,
    progressBarWidth: Math.min(
      30,
      Math.max(5, cfg.get<number>("progressBarWidth", 10))
    ),
  };
}
