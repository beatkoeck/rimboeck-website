# Rimböck Arnstorf – Website

Statische Website der Franz Rimböck Fuhrunternehmen GmbH, live unter
https://rimboeck-arnstorf.de. Kein WordPress, kein Build-Schritt, keine Datenbank.

## Hosting: GitHub Pages

- Alles im Branch `main` wird automatisch veröffentlicht (Dauer: 1–2 Minuten).
- Kein FTP/FileZilla mehr nötig.
- Domain über die Datei `CNAME`. DNS liegt weiter bei All-Inkl (A-Records auf GitHub Pages,
  `www` als CNAME auf `beatkoeck.github.io`). Die E-Mail-Postfächer bleiben bei All-Inkl.
- `.nojekyll` sorgt dafür, dass GitHub die Dateien 1:1 ausliefert.
- Saubere URLs ohne `.html` (`/leistungen`, `/jobs`) funktionieren auf GitHub Pages automatisch.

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
```

## Wer darf was ändern?

- **Inhalte** (Texte, Stellen, Bilder) dürfen Beat und Franz (`rimboeckfranz-ux`) ändern,
  auch mit Claude. Ablauf: Branch → Pull Request → mergen. Details in `CLAUDE.md`.
- **Geschützte Dateien** (Impressum, Datenschutz, Design, Technik) brauchen die Freigabe von
  Beat. Das regeln `.github/CODEOWNERS` und die Regel für den Branch `main`.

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
