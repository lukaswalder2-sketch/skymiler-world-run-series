# Skymiler World Run Series 2027

Webseite der Rennserie **Skymiler World Run Series 2027 – «The World Runs Together»**: 12 Weltstädte, 4 Distanzen, eine Saison von Tokio (14.03.2027) bis zum Finale in Dubai (05.12.2027).

**Live-Seite:** https://lukaswalder2-sketch.github.io/skymiler-world-run-series/

> **Schulprojekt:** Entstanden im Projekt «IDAF2 – Skymiler Volume III Race Series» am BZZ Stäfa (Lukas Walder, KVM 25c).
> Die Skymiler AG ist eine **fiktive Firma**. Anmeldungen, Zahlungen und Sponsoring-Anfragen sind nicht möglich, das Formular sendet keine Daten.

## Seiten

| Datei | Inhalt |
|---|---|
| `index.html` | Titelbild, Countdown bis zum ersten Rennen, Kennzahlen, nächste 3 Rennen, «Warum mitlaufen?» |
| `rennen.html` | Rennkalender mit 12 Rennen, Filter nach Kontinent, vergangene Rennen werden als «abgeschlossen» markiert |
| `anmeldung.html` | Preise, Preisrechner (Early Bird −20 %, Series Pass −15 %), Demo-Formular ohne Versand |
| `partner.html` | Sponsoring-Konzept «Deeper Bonding», 4 Pakete, Partner-Kategorien |
| `ueber-uns.html` | Skymiler AG, Volume I–III, Timeline |
| `faq.html` | 8 häufige Fragen (aufklappbar) |
| `impressum.html` | Fiktive Firmenangaben, Autor, Bildnachweis |

## Technik

- Nur **HTML, CSS und Vanilla-JavaScript**: kein Framework, kein Build-Schritt
- Gehostet mit **GitHub Pages** (Branch `main`, Ordner `/`)
- Responsiv (Handy, Tablet, Desktop), Burger-Menü auf dem Handy
- Barrierearm: semantische Elemente, Sprunglink, sichtbarer Tastaturfokus, `alt`-Texte
- Systemschrift (`"Segoe UI", Arial, sans-serif`), CI-Farben Navy `#0E2A47`, Türkis `#19A39A`, Koralle `#FF6B4A`, Off-White `#F6F4EF`

## Ordner

```
css/style.css         Gestaltung
js/rennen-daten.js    alle Rennen, Distanzen, Preise und Rabatte
js/main.js            Navigation, Countdown, Rennkarten, Filter, Preisrechner
img/                  optimierte Bilder (max. 1600 px, unter 400 KB)
```

## Bilder ergänzen

1. Das Bild auf max. 1600 px Breite verkleinern und als JPG unter 400 KB speichern.
2. Unter dem Namen aus `js/rennen-daten.js` in `img/` ablegen. Noch ohne Bild sind `vancouver.jpg` und `kapstadt.jpg`. Solange ein Bild fehlt, zeigt die Karte automatisch eine Farbfläche mit dem Stadtnamen.
3. In `impressum.html` im Bildnachweis eine neue Tabellenzeile mit Originaltitel, Fotograf/in und Lizenz ergänzen (gleicher Aufbau wie die bestehenden Zeilen).
4. Mit einem Commit ergänzen und pushen:

```powershell
git add img impressum.html
git commit -m "Bild Vancouver ergänzt"
git push
```

## Testen mit anderem Datum

Mit `?heute=JJJJ-MM-TT` in der Adresse lässt sich ein anderes Datum vortäuschen, z. B. `rennen.html?heute=2027-06-20`. Die Rennen bis Berlin erscheinen dann als «abgeschlossen».

## Lokal starten

```powershell
python -m http.server 8000
```

Danach http://localhost:8000 öffnen.

## Bildnachweis

Die Städtebilder sind mit ChatGPT bearbeitete Fotos von Wikimedia Commons (CC BY-SA). Die Details stehen auf der Seite [Impressum](impressum.html#bildnachweis).
