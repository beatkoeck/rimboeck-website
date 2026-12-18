# Rimböck Arnstorf – Website

Statische Website der Franz Rimböck Fuhrunternehmen GmbH, live unter
https://rimboeck-arnstorf.de. Kein WordPress, kein Build-Schritt, keine Datenbank.

## Hosting und Veröffentlichung

- Die Website liegt weiter bei **All-Inkl** (Domain, DNS, SSL und E-Mail bleiben dort).
- **GitHub ist die Quelle:** Alles, was im Branch `main` landet, lädt die GitHub Action
  `.github/workflows/deploy.yml` automatisch per FTPS auf den All-Inkl-Webspace hoch
  (Dauer: 1–2 Minuten). Kein FileZilla mehr nötig.
- Den Status sieht man im Tab **Actions** (grüner Haken = live).
- Einmalig nötig unter *Settings → Environments → all-inkl*: Secrets `FTP_USERNAME`,
  `FTP_PASSWORD` und die Variable `FTP_SERVER_DIR` (Zielordner, mit `/` am Ende).
  Das Environment ist nur für `main` freigegeben, andere Branches kommen nicht an den FTP-Zugang.
- Es werden nur geänderte Dateien hochgeladen. Dateien, die nur auf dem Server liegen
  (z. B. `.htaccess` für saubere URLs und www → ohne www), bleiben unangetastet.
- `README.md`, `CLAUDE.md` und `.github/` werden nicht hochgeladen.
- Nach Änderungen an `style.css` oder `app.js` die Versionsnummer `?v=…` in den fünf HTML-Seiten
  hochzählen, damit Browser nicht die alte Datei aus dem Cache nehmen.

## Inhalt

```
index.html          Startseite (Kontakt: WhatsApp, Anruf, E-Mail)
leistungen.html     Leistungen
jobs.html           Jobs / Karriere (Akkordeon, 3 Gruppen)
impressum.html      Impressum
datenschutz.html    Datenschutz
style.css           gemeinsames Design
app.js              Mobile-Menü + Jobs-Akkordeon (#anker klappt Stelle auf)
robots.txt          für Suchmaschinen
sitemap.xml         Sitemap
assets/             Logo, Bildmarke, Favicon, Fotos
CLAUDE.md           Regeln für Änderungen mit Claude
.github/CODEOWNERS  geschützte Dateien (nur mit Freigabe von @beatkoeck)
.github/workflows/  automatisches Hochladen zu All-Inkl
```

## Wer darf was ändern?

- **Inhalte** (Texte, Stellen, Bilder) dürfen Beat und Franz (`rimboeckfranz-ux`) ändern,
  auch mit Claude. Ablauf: Branch → Pull Request → mergen. Details in `CLAUDE.md`.
- **Geschützte Dateien** (Impressum, Datenschutz, Design, Technik, Deployment) brauchen die
  Freigabe von Beat. Das regeln `.github/CODEOWNERS` und die Regel für den Branch `main`.

## Kontakt-Adressen

- Allgemein: info@rimboeck-arnstorf.de
- Bewerbungen: jobs@rimboeck-arnstorf.de
- Telefon / WhatsApp: 08723 1216

## Stellenanzeigen ändern

Jede Stelle ist ein aufklappbarer `<details class="job" id="…">`-Block in einer der drei
Gruppen in `jobs.html`. Neue Stelle: Block kopieren, eindeutige `id`, Texte anpassen.
Direktlink: `https://rimboeck-arnstorf.de/jobs#<id>`.

## Tracking

Kein Tracking, keine Cookies, kein Consent-Banner nötig.
