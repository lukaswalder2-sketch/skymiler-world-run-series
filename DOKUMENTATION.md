# Dokumentation: Erstellung der Webseite

**Projekt:** IDAF2 – Skymiler Volume III Race Series · Webseite «Skymiler World Run Series 2027»
**Autor:** Lukas Walder, KVM 25c, BZZ Stäfa
**KI-Tool:** Claude Code (Anthropic), Modell Claude Opus 5.5, in der Claude-Desktop-App unter Windows 11
**Datum:** Samstag, 19.12.2026 (Erstellung) · Sonntag, 20.12.2026 (Ergänzung neue Bilder)
**Live-Seite:** https://lukaswalder2-sketch.github.io/skymiler-world-run-series/
**Repository:** https://github.com/lukaswalder2-sketch/skymiler-world-run-series

---

## 1. Chronologisches Protokoll

Zeiten gemäss Commit-Zeitstempeln (`git log`); Schritte ohne Commit sind gerundet.

| Zeit | Schritt | Was gemacht wurde |
|---|---|---|
| 09:21 | Auftrag | Prompt-Datei an Claude Code übergeben, Rückfragen erwünscht |
| 09:21 | Voraussetzungen prüfen | `git` vorhanden (2.55), `gh` **fehlt**, Git-Name/-E-Mail **nicht gesetzt**, Python 3.14 vorhanden, Bildbibliothek Pillow fehlt |
| 09:22 | Plan und Rückfragen | Plan (Seiten, Ordner, Ablauf) vorgelegt, 6 Rückfragen gestellt (E-Mail, Series Pass, Rabattberechnung, Bildquellen, Commit-Vermerk, OneDrive) |
| 09:28 | Freigabe | Antworten erhalten, `gh` selbst installiert, Login mit `gh auth login` gestartet |
| 09:29 | Git einrichten | Name, E-Mail und Standard-Branch `main` gesetzt |
| 09:30 | Projekt anlegen | Ordnerstruktur, leere Seiten, `.gitignore`, `git init` → Commit 1 |
| 09:30 | Bilder übernehmen | 5 KI-Bilder auf 1600 px verkleinert (JPG, 250–350 KB), Logo-Variante mit weisser Schrift, Favicon. Originale unverändert. `Bildquellen.md` um die Spalte «Bearbeitung: KI-bearbeitet mit ChatGPT» ergänzt → Commit 2 |
| 09:34 | Design und JavaScript | `style.css` (CI-Farben, Startnummer-Karten, Burger-Menü), `rennen-daten.js` (alle Rennen und Preise), `main.js` (Countdown, Filter, Preisrechner) → Commit 3 |
| 09:36 | Inhalte | Alle 7 Seiten mit Texten, Rennkalender, Preisen, Paketen, FAQ, Impressum und Bildnachweis → Commit 4 |
| 09:37 | Lokaler Test | Server gestartet, Links, Bilder, Funktionen und Handy-Ansicht geprüft, 1 Fehler gefunden und behoben → Commit 5 |
| 09:38 | Veröffentlichen | Öffentliches Repository erstellt und gepusht, GitHub Pages aktiviert, nach ca. 1 Minute gebaut |
| 09:40 | Online-Test | Alle Seiten, CSS, Bilder und Links auf der Live-Seite geprüft: ohne Fehler |
| 09:41 | Dokumentation | README.md und DOKUMENTATION.md geschrieben → Commit 6 «Dokumentation ergänzt», Push |

## 2. Verwendete Befehle (PowerShell)

**Voraussetzungen prüfen**
```powershell
git --version
gh --version
gh auth status
git config --global user.name
git config --global user.email
```

**Installation und Anmeldung (von Lukas selbst ausgeführt)**
```powershell
winget install GitHub.cli
gh auth login        # GitHub.com, HTTPS, Login über den Browser
```

**Git einrichten**
```powershell
git config --global user.name "Lukas Walder"
git config --global user.email "<E-Mail>"
git config --global init.defaultBranch main
```

**Projekt anlegen und committen**
```powershell
cd C:\Users\cfpre\OneDrive\Desktop\Skymiler_Vol3\04_Webseite
git init -b main
git add -A
git commit -m "Projektstruktur angelegt"
```

**Bilder verkleinern** (Python-Skript mit der Bibliothek Pillow)
```powershell
pip install Pillow
python bilder.py     # verkleinert auf 1600 px, speichert als JPG unter 400 KB
```

**Lokal testen**
```powershell
python -m http.server 8000      # danach http://localhost:8000 öffnen
```

**Veröffentlichen**
```powershell
gh repo create skymiler-world-run-series --public --source . --remote origin --push --description "Schulprojekt BZZ: Webseite der fiktiven Skymiler World Run Series 2027"
gh api -X POST repos/lukaswalder2-sketch/skymiler-world-run-series/pages -f "source[branch]=main" -f "source[path]=/"
gh api repos/lukaswalder2-sketch/skymiler-world-run-series/pages --jq .status   # "building" → "built"
```

**Abschluss**
```powershell
git add -A
git commit -m "Dokumentation ergänzt"
git push
git log --oneline
```

## 3. Commits (`git log --oneline`)

| Kurz-Hash | Commit-Nachricht |
|---|---|
| `c399714` | Projektstruktur angelegt |
| `7080d9d` | Bilder optimiert und Logo-Varianten ergänzt |
| `589db2d` | Design und JavaScript-Grundfunktionen erstellt |
| `6fd7dfd` | Inhalte aller Seiten erstellt |
| `fa0a11e` | Lokaler Test: Startnummer-Punkte über Bildern sichtbar gemacht |
| `a0d5282` | Dokumentation ergänzt |
| `003118e` | Neue Bilder Dubai, Berlin, Genf, Singapur und Rio eingebaut |
| *(siehe `git log`)* | Dokumentation zur Bild-Ergänzung nachgeführt |

Der Hash des letzten Commits kann nicht in der Datei stehen, die in diesem Commit gespeichert wird. Er ist mit `git log --oneline` oder auf GitHub unter «Commits» sichtbar.

Jeder Commit enthält zusätzlich den Vermerk `Co-Authored-By: Claude`, damit nachvollziehbar ist, dass die KI mitgearbeitet hat.

## 4. Probleme und Lösungen

| Problem | Lösung |
|---|---|
| Die GitHub CLI `gh` war nicht installiert. | Mit `winget install GitHub.cli` installiert. Danach musste PowerShell neu gestartet werden, damit der Befehl gefunden wird. |
| In Git waren weder Name noch E-Mail gesetzt. | Mit `git config --global` gesetzt. Hinweis: In einem öffentlichen Repository ist die E-Mail-Adresse in jedem Commit sichtbar. |
| Für das Verkleinern der Bilder fehlte eine Bildbibliothek. | Pillow mit `pip install Pillow` installiert. |
| Im Logo ist die Schrift navyblau und wäre im navyblauen Kopfbereich unsichtbar. | Zweite Logo-Variante `logo-weiss.png` mit weisser Schrift erzeugt. Das Original bleibt unverändert. |
| Widerspruch: Im Auftrag gilt der Series Pass für alle 12 Rennen, im Faktenblatt für 3 Rennen nach Wahl. | Rückfrage gestellt. Umgesetzt wurde die Version aus dem Auftrag (alle 12 Rennen, −15 %). |
| Wie werden Early Bird und Series Pass kombiniert? | Nacheinander abgezogen (×0,80 × 0,85 = −32 %). Beispiel Marathon, alle 12 Rennen: CHF 1'740.00 → CHF 1'183.20. |
| Git meldete beim Commit Warnungen wegen Zeilenenden (LF/CRLF) unter Windows. | Datei `.gitattributes` angelegt: Textdateien einheitlich mit LF, Bilder als Binärdateien. |
| Beim Test waren die oberen zwei «Sicherheitsnadeln» der Rennkarten vom Bild verdeckt. | Die Punkte liegen jetzt als eigene Ebene (`::after`) über dem Bild, Nummer und Badge wurden etwas nach innen verschoben. |
| Für 7 Städte gibt es noch keine Bilder. | Fehlt ein Bild, zeigt die Karte automatisch eine Farbfläche mit dem Stadtnamen. Neue Bilder werden einfach in `img/` abgelegt. Der Browser meldet dabei für die fehlenden Dateien einen Fehler «Datei nicht gefunden»; das ist so gewollt. |
| Die vergangenen Rennen lassen sich heute (Dezember 2026) nicht testen, weil die Saison noch nicht begonnen hat. | Testfunktion eingebaut: Mit `?heute=2027-06-20` in der Adresse wird ein anderes Datum vorgetäuscht. |
| Screenshots in der Handy-Emulation des Test-Browsers wurden abgeschnitten. | Die Handy-Ansicht (375 px) wurde per Skript geprüft: auf keiner Seite seitlicher Überlauf, Burger-Menü auf allen Seiten funktionsfähig. |

## 5. Tests

**Lokal (http://localhost:8000) und online (GitHub Pages):**
- Alle 7 Seiten erreichbar. Alle internen Links, Bilder, CSS- und JS-Dateien laden (17 Dateien geprüft, nach der Ergänzung vom 20.12.2026 20 Dateien, jeweils 0 Fehler). Relative Pfade funktionieren auch im Unterordner von GitHub Pages.
- Jede Seite hat `header`, `nav`, `main` und `footer` sowie genau eine Hauptüberschrift (`h1`). Alle Bilder haben einen `alt`-Text. Kein «ß» in den Texten.
- Countdown: 84 Tage, 14 Stunden bis zum 14.03.2027, 08:00 Uhr Tokio (= 00:00 Uhr Schweizer Zeit).
- Filter «Asien»: Tokio, Singapur und Dubai (3 Rennen).
- Testdatum 20.06.2027: Tokio, Paris, London, New York und Berlin werden als «abgeschlossen» angezeigt.
- Preisrechner: 10 km CHF 65.00 · Marathon CHF 145.00 · Marathon mit Early Bird CHF 116.00 · Marathon mit Series Pass CHF 1'479.00 · mit beiden Rabatten CHF 1'183.20.
- Formular: Beim Absenden erscheint nur «Dies ist ein Schulprojekt – es wurde nichts übermittelt.» Das Formular hat keine Zieladresse (`action`), es wird nichts gesendet oder gespeichert.
- Handy-Ansicht (375 px): kein seitliches Scrollen, Burger-Menü öffnet und schliesst (auch mit der Escape-Taste).

## 6. Finale URL

**https://lukaswalder2-sketch.github.io/skymiler-world-run-series/**

## 7. Prompts an das KI-Tool (Claude Code)

1. Prompt-Datei «Prompt_Claude_Code_Webseite.md» (vollständiger Auftrag mit den Schritten 1–8) und dazu: «erstelle. stelle Rückfragen bei unklarheiten?»
2. Antworten auf die Rückfragen: «1. nutze die mail: [E-Mail-Adresse]. 2. Ist egal. 3. passt 4. Ja. 5. ja 6. passt schon»
3. «Login erledigt» (nach `gh auth login`)
4. Ergänzung vom 20.12.2026: «1. Die 5 neuen Bilder einbauen: Rennkarten für Dubai, Berlin, Genf, Singapur und Rio, neue Abschnitte «Race Village» und «Grand Finale Dubai» auf der Startseite, Genf-Bild auf der Partner-Seite. 2. Den Bildnachweis im Impressum ergänzen. 3. Einen dezenten Hinweisstreifen auf der Startseite anbringen: Schulprojekt, Lukas Walder, KVM 25c. 4. Testen, veröffentlichen und die DOKUMENTATION.md ergänzen.»

---

## 8. Ergänzung vom 20.12.2026: neue KI-Bilder

### Protokoll

| Zeit | Schritt | Was gemacht wurde |
|---|---|---|
| 11:20 | Auftrag | 5 neue KI-Bilder (Dubai, Berlin Race Village, Genf, Singapur Nachtlauf, Rio Zieleinlauf) liegen in `02_Bilder\KI-Bilder` |
| 11:21 | Bilder optimieren | Mit dem gleichen Python-Skript auf 1600 px verkleinert, JPG 235–339 KB. Originale unverändert. Jedes Bild angeschaut und einen passenden `alt`-Text geschrieben |
| 11:23 | Einbauen | Rennkarten Dubai, Berlin, Genf, Singapur und Rio zeigen jetzt Bilder statt Farbflächen. Startseite: neue Abschnitte «Race Village» (Berlin-Bild, Bild links, Text rechts) und «Grand Finale Dubai» (Bild über die ganze Breite). Partner-Seite: Genf-Bild als Beispiel «Ihre Marke an der Strecke» |
| 11:25 | Bildnachweis und Hinweis | Die 5 vorbereiteten Zeilen im Bildnachweis aktiviert und um die Verwendung ergänzt. Dezenter Hinweisstreifen oben auf der Startseite: «Schulprojekt von Lukas Walder, KVM 25c, BZZ Stäfa – die Skymiler AG ist fiktiv.» |
| 11:26 | Commit | `003118e` «Neue Bilder Dubai, Berlin, Genf, Singapur und Rio eingebaut» |
| 11:26 | Lokaler Test | Alle Seiten, Links, Bilder, Alt-Texte und die Handy-Breite (375 px) per Skript geprüft, neue Abschnitte in Desktop-Breite angeschaut: ohne Fehler |
| 11:27 | Veröffentlichen | `git push`, GitHub Pages baut die Seite automatisch neu |
| 11:31 | Online-Test | Live-Seite geprüft: alle 20 Dateien laden, die neuen Abschnitte und der Hinweisstreifen sind online |
| 11:32 | Dokumentation | README und dieses Kapitel nachgeführt, Commit und Push |

### Befehle

```powershell
python bilder2.py                 # 5 neue Bilder verkleinern
python -m http.server 8000        # lokal testen
git add -A
git commit -m "Neue Bilder Dubai, Berlin, Genf, Singapur und Rio eingebaut"
git push                          # GitHub Pages baut automatisch neu
gh api repos/lukaswalder2-sketch/skymiler-world-run-series/pages/builds/latest --jq .status   # "built"
```

### Probleme und Lösungen

| Problem | Lösung |
|---|---|
| Die Statusabfrage für den GitHub-Pages-Build lieferte in PowerShell einen Fehler, weil die Anführungszeichen im `--jq`-Ausdruck falsch übergeben wurden. | Einfachere Abfrage ohne Anführungszeichen verwendet (`--jq .status`). Der Build war erfolgreich. |
| Auf den KI-Bildern sind teilweise falsch geschriebene Texte zu sehen, z. B. «WOUEB RUN SERIEIS» auf Fahnen in Dubai oder «SRMILUER APPAREL» in Berlin. | Typischer Fehler von KI-Bildgeneratoren. Auf der Webseite fällt es in der kleinen Darstellung kaum auf; die Bilder wurden unverändert übernommen. |
| Auf dem Rio-Bild ist im Hintergrund der Schriftzug einer echten Hotelkette auf einem Hochhaus zu sehen (aus dem Originalfoto). | Die Marke erscheint nicht als Partner, sondern nur als Teil der Stadtansicht. Bild unverändert übernommen; beim Partner-Auftritt werden weiterhin nur Platzhalter («Ihre Marke hier») verwendet. |
| Für Vancouver und Kapstadt gibt es noch keine Bilder. | Diese Karten zeigen weiterhin automatisch die Farbfläche mit dem Stadtnamen. |
