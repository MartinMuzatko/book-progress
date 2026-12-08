/**
 * Book Progress – VS Code Extension
 *
 * Misst Wörter, Zeichen und Seiten der aktiven Markdown-Datei
 * und zeigt den Fortschritt in der Statusbar an.
 *
 * Architektur:
 *  - config.ts              → Einstellungen aus VS Code lesen
 *  - textStats.ts           → reine Zähl-/Berechnungslogik (ohne VS Code API)
 *  - progressBar.ts         → Unicode-Progress-Bar für die Statusbar
 *  - statusBarController.ts → Statusbar-Item, Events, UI-Update
 *  - extension.ts           → activate / deactivate (Einstiegspunkt)
 */

import * as vscode from "vscode";
import { StatusBarController } from "./statusBarController";

let controller: StatusBarController | undefined;

/**
 * Wird aufgerufen, sobald die Extension aktiviert wird
 * (hier: beim Öffnen einer Markdown-Datei).
 */
export function activate(context: vscode.ExtensionContext): void {
  controller = new StatusBarController();
  context.subscriptions.push(controller);

  // Einstellungen per Statusbar-Klick / Command Palette
  context.subscriptions.push(
    vscode.commands.registerCommand("bookProgress.openSettings", () => {
      controller?.openSettings();
    })
  );
}

/**
 * Aufräumen beim Deaktivieren der Extension.
 * Disposables werden über context.subscriptions bereits entsorgt;
 * hier nur der lokale Verweis zurücksetzen.
 */
export function deactivate(): void {
  controller = undefined;
}
