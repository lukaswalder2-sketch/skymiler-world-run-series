/* ==========================================================
   Skymiler World Run Series 2027 – Funktionen
   Vanilla-JavaScript, ohne Framework.
   Benötigt js/rennen-daten.js (wird vorher geladen).
   ========================================================== */

"use strict";

/* ---------- Hilfsfunktionen ---------- */

const WOCHENTAGE = ["So", "Mo", "Di", "Mi", "Do", "Fr", "Sa"];

/* Heutiges Datum als "JJJJ-MM-TT".
   Zum Testen kann ein Datum in der Adresse mitgegeben werden: rennen.html?heute=2027-06-01 */
function heuteIso() {
  const param = new URLSearchParams(window.location.search).get("heute");
  if (param && /^\d{4}-\d{2}-\d{2}$/.test(param)) return param;
  const d = new Date();
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const tt = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${mm}-${tt}`;
}

/* Ein Rennen gilt als abgeschlossen, sobald der Renntag vorbei ist. */
function istAbgeschlossen(rennen) {
  return heuteIso() > rennen.datum;
}

/* "2027-03-14" -> "So, 14.03.2027" */
function datumText(iso) {
  const [j, m, t] = iso.split("-").map(Number);
  const wochentag = WOCHENTAGE[new Date(j, m - 1, t).getDay()];
  return `${wochentag}, ${String(t).padStart(2, "0")}.${String(m).padStart(2, "0")}.${j}`;
}

/* Schweizer Zahlenformat mit Apostroph: 1183.2 -> "1'183.20" */
function chf(betrag) {
  const [ganz, rappen] = betrag.toFixed(2).split(".");
  return `CHF ${ganz.replace(/\B(?=(\d{3})+(?!\d))/g, "'")}.${rappen}`;
}

function el(tag, klasse, text) {
  const e = document.createElement(tag);
  if (klasse) e.className = klasse;
  if (text !== undefined) e.textContent = text;
  return e;
}

/* ---------- Navigation (Burger-Menü) ---------- */

function initNavigation() {
  const knopf = document.querySelector(".burger");
  const nav = document.getElementById("hauptnavigation");
  if (!knopf || !nav) return;

  const schliessen = () => {
    knopf.setAttribute("aria-expanded", "false");
    knopf.setAttribute("aria-label", "Menü öffnen");
    nav.classList.remove("offen");
  };

  knopf.addEventListener("click", () => {
    const offen = knopf.getAttribute("aria-expanded") === "true";
    if (offen) {
      schliessen();
    } else {
      knopf.setAttribute("aria-expanded", "true");
      knopf.setAttribute("aria-label", "Menü schliessen");
      nav.classList.add("offen");
    }
  });

  /* Escape schliesst das Menü und setzt den Fokus zurück auf den Knopf */
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && nav.classList.contains("offen")) {
      schliessen();
      knopf.focus();
    }
  });

  /* Beim Wechsel auf Desktop-Breite Menü-Zustand zurücksetzen */
  window.matchMedia("(min-width: 961px)").addEventListener("change", schliessen);
}

/* ---------- Countdown bis zum ersten Rennen ---------- */

function initCountdown() {
  const box = document.getElementById("countdown");
  if (!box) return;

  const felder = {
    tage: box.querySelector('[data-einheit="tage"]'),
    stunden: box.querySelector('[data-einheit="stunden"]'),
    minuten: box.querySelector('[data-einheit="minuten"]'),
    sekunden: box.querySelector('[data-einheit="sekunden"]')
  };

  function aktualisieren() {
    const rest = SAISONSTART.getTime() - Date.now();
    if (rest <= 0) {
      const titel = document.getElementById("countdown-titel");
      if (titel) titel.textContent = "Die Saison 2027 läuft – wir sehen uns an der Startlinie!";
      box.hidden = true;
      clearInterval(timer);
      return;
    }
    const s = Math.floor(rest / 1000);
    felder.tage.textContent = Math.floor(s / 86400);
    felder.stunden.textContent = String(Math.floor((s % 86400) / 3600)).padStart(2, "0");
    felder.minuten.textContent = String(Math.floor((s % 3600) / 60)).padStart(2, "0");
    felder.sekunden.textContent = String(s % 60).padStart(2, "0");
  }

  const timer = setInterval(aktualisieren, 1000);
  aktualisieren();
}

/* ---------- Renn-Karte (Startnummer-Stil) ---------- */

function rennKarte(rennen) {
  const abgeschlossen = istAbgeschlossen(rennen);

  const li = el("li", "bib renn-karte" + (abgeschlossen ? " abgeschlossen" : ""));
  li.dataset.kontinent = rennen.kontinent;

  /* Bild oder – falls (noch) keine Datei vorhanden ist – Farbfläche mit Stadtname */
  const bildbox = el("div", "bildbox");
  const img = document.createElement("img");
  img.src = "img/" + rennen.bild;
  img.alt = rennen.alt;
  img.loading = "lazy";
  img.width = 800;
  img.height = 450;
  img.addEventListener("error", () => {
    const flaeche = el("div", "farbflaeche", rennen.stadt);
    flaeche.setAttribute("aria-hidden", "true");
    img.replaceWith(flaeche);
  });
  bildbox.append(img);

  const nr = el("span", "renn-nr", "#" + rennen.nr);
  nr.setAttribute("aria-label", "Rennen Nummer " + rennen.nr);
  bildbox.append(nr);

  if (abgeschlossen) {
    bildbox.append(el("span", "renn-badge status-abgeschlossen", "abgeschlossen"));
  } else if (rennen.besonderheit) {
    bildbox.append(el("span", "renn-badge", rennen.besonderheit));
  }
  li.append(bildbox);

  const text = el("div", "text");
  text.append(el("h3", "", rennen.stadt));
  const datum = el("p", "datum");
  const time = el("time", "", datumText(rennen.datum));
  time.dateTime = rennen.datum;
  datum.append(time);
  text.append(datum);
  text.append(el("p", "land", `${rennen.land} · ${rennen.kontinent}`));

  const liste = el("ul", "distanzen");
  liste.setAttribute("aria-label", "Distanzen");
  DISTANZEN.forEach((d) => liste.append(el("li", "", d.name)));
  text.append(liste);

  if (abgeschlossen) {
    text.append(el("p", "land", "Dieses Rennen ist vorbei. Danke an alle Finisher!"));
  } else {
    const link = el("a", "btn btn--cta", "Startplatz sichern");
    link.href = "anmeldung.html?rennen=" + rennen.nr;
    link.setAttribute("aria-label", "Startplatz sichern für " + rennen.stadt);
    text.append(link);
  }

  li.append(text);
  return li;
}

/* ---------- Startseite: die nächsten 3 Rennen ---------- */

function initNaechsteRennen() {
  const ziel = document.getElementById("naechste-rennen");
  if (!ziel) return;

  const kommende = RENNEN.filter((r) => !istAbgeschlossen(r));
  if (kommende.length === 0) {
    const p = el("p", "", "Die Saison 2027 ist abgeschlossen. Danke an alle Läuferinnen und Läufer!");
    ziel.replaceWith(p);
    return;
  }
  kommende.slice(0, 3).forEach((r) => ziel.append(rennKarte(r)));
}

/* ---------- Rennkalender mit Kontinent-Filter ---------- */

function initRennkalender() {
  const liste = document.getElementById("rennen-liste");
  if (!liste) return;

  RENNEN.forEach((r) => liste.append(rennKarte(r)));

  const filter = document.getElementById("filter");
  const treffer = document.getElementById("treffer");

  function anwenden(kontinent) {
    let anzahl = 0;
    liste.querySelectorAll(".renn-karte").forEach((karte) => {
      const sichtbar = kontinent === "alle" || karte.dataset.kontinent === kontinent;
      karte.hidden = !sichtbar;
      if (sichtbar) anzahl++;
    });
    filter.querySelectorAll("button").forEach((b) => {
      b.setAttribute("aria-pressed", String(b.dataset.kontinent === kontinent));
    });
    treffer.textContent = anzahl === 1 ? "1 Rennen angezeigt" : `${anzahl} Rennen angezeigt`;
  }

  filter.addEventListener("click", (e) => {
    const knopf = e.target.closest("button[data-kontinent]");
    if (knopf) anwenden(knopf.dataset.kontinent);
  });

  anwenden("alle");
}

/* ---------- Anmeldung: Preisrechner + Demo-Formular ---------- */

function initAnmeldung() {
  const form = document.getElementById("anmeldeformular");
  if (!form) return;

  const auswahlRennen = document.getElementById("rennen");
  const earlyBird = document.getElementById("early-bird");
  const seriesPass = document.getElementById("series-pass");
  const zeilen = document.getElementById("preis-zeilen");
  const total = document.getElementById("preis-total");
  const meldung = document.getElementById("meldung");

  /* Auswahlliste mit allen noch offenen Rennen füllen */
  RENNEN.forEach((r) => {
    const opt = document.createElement("option");
    opt.value = String(r.nr);
    opt.textContent = `${r.nr}. ${r.stadt} – ${datumText(r.datum)}`;
    if (istAbgeschlossen(r)) {
      opt.disabled = true;
      opt.textContent += " (abgeschlossen)";
    }
    auswahlRennen.append(opt);
  });

  /* Vorauswahl über Link, z. B. anmeldung.html?rennen=3 */
  const vorauswahl = new URLSearchParams(window.location.search).get("rennen");
  const option = vorauswahl && auswahlRennen.querySelector(`option[value="${CSS.escape(vorauswahl)}"]`);
  if (option && !option.disabled) auswahlRennen.value = vorauswahl;

  function zeile(text, betrag, klasse) {
    const li = el("li", klasse || "");
    li.append(el("span", "", text), el("span", "", betrag));
    zeilen.append(li);
  }

  function berechnen() {
    const distanzId = form.querySelector('input[name="distanz"]:checked').value;
    const distanz = DISTANZEN.find((d) => d.id === distanzId);
    const pass = seriesPass.checked;

    auswahlRennen.disabled = pass;

    const anzahlRennen = pass ? RENNEN.length : 1;
    let preis = distanz.preis * anzahlRennen;

    zeilen.replaceChildren();

    if (pass) {
      zeile(`${distanz.name}, alle ${RENNEN.length} Rennen (${RENNEN.length} × ${chf(distanz.preis)})`, chf(preis));
    } else {
      const r = RENNEN.find((x) => String(x.nr) === auswahlRennen.value);
      zeile(`${distanz.name}${r ? ", " + r.stadt : ""}`, chf(preis));
    }

    /* Rabatte werden nacheinander abgezogen (Early Bird, dann Series Pass) */
    if (earlyBird.checked) {
      const abzug = preis * RABATT_EARLY_BIRD;
      preis -= abzug;
      zeile("Early Bird −20 %", "− " + chf(abzug), "rabatt");
    }
    if (pass) {
      const abzug = preis * RABATT_SERIES_PASS;
      preis -= abzug;
      zeile("Series Pass −15 %", "− " + chf(abzug), "rabatt");
    }

    total.textContent = chf(preis);
  }

  form.addEventListener("input", berechnen);
  form.addEventListener("change", berechnen);

  /* Schulprojekt: Es wird NICHTS gesendet oder gespeichert. */
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    meldung.hidden = false;
    meldung.textContent = "Dies ist ein Schulprojekt – es wurde nichts übermittelt.";
    meldung.focus();
  });

  form.addEventListener("reset", () => {
    meldung.hidden = true;
    setTimeout(berechnen, 0);
  });

  berechnen();
}

/* ---------- Start ---------- */

document.addEventListener("DOMContentLoaded", () => {
  initNavigation();
  initCountdown();
  initNaechsteRennen();
  initRennkalender();
  initAnmeldung();
});
