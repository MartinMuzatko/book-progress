# Book Progress

VS Code / Cursor Extension für Autoren: misst den Fortschritt eines Buchprojekts anhand der **aktiven Markdown-Datei**.

## Features

- Liest die aktive `.md`-Datei
- Zählt **Wörter** (Whitespace-getrennt)
- Zählt **alle Zeichen** inkl. Leerzeichen und Sonderzeichen
- Berechnet die **Seitenanzahl** aus Wörter ÷ Wörter-pro-Seite
- Zeigt den Fortschritt in der **Statusbar** als Progress-Bar mit Hinweisen
- **Konfigurierbar**: Wörter pro Seite, Zielseiten

## Statusbar

Beispiel:

```text
$(book) [██████░░░░] 60% · 72.000 Wörter · 180/300 S.
```

- Progress-Bar: Anteil der aktuellen Seiten an den Zielseiten
- Zielwörter ergeben sich automatisch: `targetPages × wordsPerPage`
- Tooltip und Klick auf das Item zeigen weitere Details (Zeichen, Seiten, Zielwerte)

## Standardwerte

| Einstellung | Standard |
|---|---|
| Wörter pro Buchseite | `400` |
| Zielseiten | `300` |

Daraus: Zielwörter = `300 × 400 = 120000`.

## Einstellungen

In den VS Code / Cursor Settings:

| Key | Beschreibung |
|---|---|
| `bookProgress.wordsPerPage` | Wörter pro Buchseite |
| `bookProgress.targetPages` | Zielseitenanzahl |
| `bookProgress.progressBarWidth` | Breite der Bar in Zeichen (5–30, Standard 10) |

## Installation (Entwicklung)

Voraussetzungen: Node.js, npm.

```bash
cd ~/dev/github-private/book-progress
npm install
npm run compile
```

Danach in Cursor/VS Code:

1. Workspace `book-progress` öffnen
2. `F5` → Extension Development Host starten
3. Eine Markdown-Datei öffnen → Statusbar zeigt den Fortschritt

## Architektur

```text
src/
  extension.ts            # activate / deactivate
  config.ts               # Settings lesen
  textStats.ts            # Wort-/Zeichen-/Seitenzählung (ohne VS Code API)
  progressBar.ts          # Unicode-Progress-Bar
  statusBarController.ts  # Statusbar + Event-Handling
```

Keine externen APIs – nur die VS Code Extension API und lokale Textanalyse.

## Commands

| Command | Beschreibung |
|---|---|
| `Book Progress: Details anzeigen` | Kennzahlen als Info-Message |

## Lizenz

MIT
