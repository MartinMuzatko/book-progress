import * as vscode from "vscode";
import { getConfig } from "./config";
import { renderProgressBar, toPercent } from "./progressBar";
import { analyzeText } from "./textStats";

/**
 * Verwaltet das Statusbar-Item und reagiert auf Editor-/Config-Änderungen.
 */
export class StatusBarController implements vscode.Disposable {
  private readonly statusBarItem: vscode.StatusBarItem;
  private readonly disposables: vscode.Disposable[] = [];

  constructor() {
    // Rechts in der Statusbar, hohe Priorität = weiter links im rechten Block
    this.statusBarItem = vscode.window.createStatusBarItem(
      vscode.StatusBarAlignment.Right,
      100
    );
    this.statusBarItem.command = "bookProgress.openSettings";
    this.statusBarItem.tooltip = "Book Progress – Klicken für Einstellungen";
    this.disposables.push(this.statusBarItem);

    // Sofort aktualisieren und auf relevante Events horchen
    this.update();

    this.disposables.push(
      vscode.window.onDidChangeActiveTextEditor(() => this.update()),
      // Bei Tippen mitlaufen (Inhalt der aktiven Datei)
      vscode.workspace.onDidChangeTextDocument((event) => {
        const editor = vscode.window.activeTextEditor;
        if (editor && event.document === editor.document) {
          this.update();
        }
      }),
      vscode.workspace.onDidChangeConfiguration((event) => {
        if (event.affectsConfiguration("bookProgress")) {
          this.update();
        }
      })
    );
  }

  /**
   * Liest die aktive Markdown-Datei, berechnet Stats und aktualisiert die Statusbar.
   * Bei Nicht-Markdown oder ohne Editor wird das Item ausgeblendet.
   */
  update(): void {
    const editor = vscode.window.activeTextEditor;
    if (!editor || editor.document.languageId !== "markdown") {
      this.statusBarItem.hide();
      return;
    }

    const config = getConfig();
    const stats = analyzeText(editor.document.getText(), config.wordsPerPage);

    // Fortschritt = aktuelle Seiten / Zielseiten
    // (äquivalent zu Wörter / (targetPages × wordsPerPage))
    const pageRatio = stats.pages / config.targetPages;
    const bar = renderProgressBar(pageRatio, config.progressBarWidth);
    const percent = toPercent(pageRatio);

    const pagesRounded = Math.round(stats.pages * 10) / 10;
    const wordsFormatted = formatNumber(stats.words);
    const targetWordsFormatted = formatNumber(config.targetWords);

    // Kompakte Statusbar-Zeile mit Progress-Bar und Hinweisen
    this.statusBarItem.text = `$(book) [${bar}] ${percent}% · ${wordsFormatted} Wörter · ${pagesRounded}/${config.targetPages} S.`;
    this.statusBarItem.tooltip = [
      "Book Progress",
      `Wörter: ${wordsFormatted} / ${targetWordsFormatted}`,
      `Zeichen: ${formatNumber(stats.characters)}`,
      `Seiten: ${pagesRounded} / ${config.targetPages} (${config.wordsPerPage} Wörter/Seite)`,
      `Fortschritt: ${percent}%`,
      "",
      "Klicken für Einstellungen",
    ].join("\n");

    this.statusBarItem.show();
  }

  /**
   * Öffnet die Extension-Einstellungen in VS Code.
   */
  openSettings(): void {
    void vscode.commands.executeCommand(
      "workbench.action.openSettings",
      "@ext:martinmuzatko.book-progress"
    );
  }

  dispose(): void {
    for (const d of this.disposables) {
      d.dispose();
    }
  }
}

/** Tausendertrennung für die Anzeige (de-DE). */
function formatNumber(value: number): string {
  return Math.round(value).toLocaleString("de-DE");
}
