/* ==========================================================
   Rennkalender 2027 – zentrale Daten für alle Seiten
   ----------------------------------------------------------
   Bilder ergänzen: einfach eine Datei mit dem Namen aus "bild"
   in den Ordner img/ legen (z. B. img/dubai.jpg, max. 1600 px,
   unter 400 KB). Fehlt das Bild, erscheint automatisch eine
   Farbfläche mit dem Stadtnamen. Danach Bildnachweis in
   impressum.html ergänzen.
   ========================================================== */

const RENNEN = [
  { nr: 1,  stadt: "Tokio",          land: "Japan",           kontinent: "Asien",        datum: "2027-03-14", bild: "tokio.jpg",
    alt: "Läuferinnen und Läufer beim Skymiler-Rennen in Tokio, im Hintergrund der Tokyo Tower" },
  { nr: 2,  stadt: "Paris",          land: "Frankreich",      kontinent: "Europa",       datum: "2027-04-11", bild: "paris.jpg",
    alt: "Läuferfeld des Skymiler-Rennens in Paris vor dem Eiffelturm" },
  { nr: 3,  stadt: "London",         land: "Grossbritannien", kontinent: "Europa",       datum: "2027-05-02", bild: "london.jpg",
    alt: "Läuferinnen und Läufer überqueren die Tower Bridge in London unter einem Skymiler-Torbogen" },
  { nr: 4,  stadt: "New York",       land: "USA",             kontinent: "Nordamerika",  datum: "2027-05-23", bild: "new-york.jpg",
    alt: "Skymiler-Rennen auf der Brooklyn Bridge in New York mit der Skyline von Manhattan" },
  { nr: 5,  stadt: "Berlin",         land: "Deutschland",     kontinent: "Europa",       datum: "2027-06-13", bild: "berlin.jpg",
    alt: "Skymiler Race Village vor dem Brandenburger Tor in Berlin mit Zelten, Bühne und Startnummernausgabe" },
  { nr: 6,  stadt: "Singapur",       land: "Singapur",        kontinent: "Asien",        datum: "2027-07-04", bild: "singapur.jpg",
    alt: "Nachtlauf der Skymiler-Serie über die beleuchtete Helix-Brücke an der Marina Bay in Singapur", besonderheit: "Nachtlauf" },
  { nr: 7,  stadt: "Sydney",         land: "Australien",      kontinent: "Ozeanien",     datum: "2027-07-25", bild: "sydney.jpg",
    alt: "Läuferinnen und Läufer beim Skymiler-Rennen in Sydney vor dem Opernhaus" },
  { nr: 8,  stadt: "Vancouver",      land: "Kanada",          kontinent: "Nordamerika",  datum: "2027-08-22", bild: "vancouver.jpg",
    alt: "Skymiler-Rennen in Vancouver" },
  { nr: 9,  stadt: "Genf",           land: "Schweiz",         kontinent: "Europa",       datum: "2027-09-12", bild: "genf.jpg",
    alt: "Verpflegungsstand beim Skymiler-Rennen in Genf, im Hintergrund der Jet d'eau mit Regenbogen" },
  { nr: 10, stadt: "Kapstadt",       land: "Südafrika",       kontinent: "Afrika",       datum: "2027-10-03", bild: "kapstadt.jpg",
    alt: "Skymiler-Rennen in Kapstadt" },
  { nr: 11, stadt: "Rio de Janeiro", land: "Brasilien",       kontinent: "Südamerika",   datum: "2027-11-07", bild: "rio.jpg",
    alt: "Jubelnde Läuferinnen und Läufer im Ziel des Skymiler-Rennens an der Copacabana in Rio de Janeiro" },
  { nr: 12, stadt: "Dubai",          land: "Vereinigte Arabische Emirate", kontinent: "Asien", datum: "2027-12-05", bild: "dubai.jpg",
    alt: "Läuferinnen und Läufer beim Grand Finale der Skymiler-Serie in Dubai bei Sonnenaufgang, im Hintergrund der Burj Khalifa", besonderheit: "Saisonfinale" }
];

const DISTANZEN = [
  { id: "5k",  name: "5 km",         preis: 45 },
  { id: "10k", name: "10 km",        preis: 65 },
  { id: "hm",  name: "Halbmarathon", preis: 95 },
  { id: "m",   name: "Marathon",     preis: 145 }
];

const RABATT_EARLY_BIRD = 0.20;
const RABATT_SERIES_PASS = 0.15;

/* Start des ersten Rennens: Tokio, 14.03.2027, 08:00 Ortszeit (UTC+9) */
const SAISONSTART = new Date("2027-03-14T08:00:00+09:00");
