# Anleitung für Claude – Website Rimböck Arnstorf

Statische Website der Franz Rimböck Fuhrunternehmen GmbH (rimboeck-arnstorf.de).
Gehostet bei All-Inkl. Alles, was im Branch `main` landet, lädt eine GitHub Action automatisch
hoch und ist nach 1–2 Minuten live (Status im Tab „Actions“).
Kein Build-Schritt, kein CMS, keine Datenbank. Nur HTML, CSS und Bilder.

## Was du ändern darfst (ohne Freigabe)

Nur **Inhalte**:

- Texte auf `index.html` (Startseite), `leistungen.html` und `jobs.html`
- Stellenanzeigen in `jobs.html` (hinzufügen, ändern, entfernen)
- Bilder in `assets/` (neue Bilder ergänzen, vorhandene austauschen)

## Was du NICHT ändern darfst

Diese Dateien sind geschützt. Änderungen daran braucht die Freigabe von Beat (@beatkoeck):

- `impressum.html`, `datenschutz.html` (rechtliche Seiten)
- `style.css`, `app.js` (Design und Technik)
- `.github/` (inkl. Deployment), `robots.txt`, `sitemap.xml`, `README.md`, diese Datei

Auch in den erlaubten Dateien gilt: den `<head>`-Bereich (Meta-Tags, Search-Console-Tag,
Canonical, `style.css?v=…`) und das Grundgerüst (Header, Navigation, Footer) nicht verändern.
Wenn eine Bitte eine geschützte Datei betrifft: nichts ändern, sondern sagen, dass Beat
das freigeben muss.

## So veröffentlichst du eine Änderung

Direkt auf `main` pushen ist gesperrt. Immer so:

1. Neuen Branch anlegen, z. B. `inhalt/pflasterer-text`.
2. Änderung machen, sinnvolle Commit-Nachricht auf Deutsch.
3. Pull Request nach `main` öffnen und direkt mergen (für Inhalte ist keine Freigabe nötig).
4. Im Tab „Actions“ warten, bis das Hochladen grün ist, dann auf https://rimboeck-arnstorf.de
   prüfen, ob die Änderung live ist.

Fasst ein Pull Request eine geschützte Datei an, wartet er auf Beats Freigabe. Das ist so gewollt.

## Regeln für Texte

- **Nichts erfinden.** Keine Benefits, Zahlen, Gehälter, Zertifikate oder Leistungen, die
  nicht schon auf der Website stehen oder die Franz Rimböck nicht ausdrücklich nennt.
- Rimböck macht **Tiefbau, Straßenbau, Erdbau, Pflasterbau**, Fuhrbetrieb, Diesel & Heizöl,
  Containerservice und Hausmeisterservice. **Kein Hochbau.** (Betoniert wird im Tiefbau.)
- Ansprache: **Jobs-Seite mit „du“**, alle anderen Seiten mit **„Sie“**.
- Familienbetrieb seit 1955, Sitz: Pfarrkirchener Straße 33, 94424 Arnstorf.
- Telefon überall: **08723 1216** (Link: `tel:+4987231216`).
- E-Mail allgemein: **info@rimboeck-arnstorf.de**. E-Mail für Bewerbungen:
  **jobs@rimboeck-arnstorf.de**.
- WhatsApp-Link: `https://wa.me/4987231216`.
- Kurz und klar schreiben, kein Marketing-Blabla.

## Stellenanzeigen in jobs.html

Die Stellen sind in drei Gruppen sortiert (Fahrer & Maschinen, Baustelle, Bauleitung).
Jede Stelle ist ein aufklappbarer Block `<details class="job" id="…">`.

- **Neue Stelle:** einen vorhandenen `<details class="job">`-Block kopieren, eindeutige `id`
  vergeben (klein, mit Bindestrich, z. B. `id="kranfahrer"`), Titel, Eckdaten, Aufgaben und
  Profil anpassen. Der Bewerben-Button bleibt ein `mailto:jobs@rimboeck-arnstorf.de` mit
  passendem Betreff (`?subject=Bewerbung%3A%20…`).
  Daneben steht ein Button „Per WhatsApp“ (`https://wa.me/4987231216?text=…`) mit vorausgefülltem
  Text „Hallo, ich interessiere mich für die Stelle als <Titel>.“ – bei neuen Stellen mitkopieren und anpassen.
- **Stelle entfernen:** den ganzen `<details>`-Block löschen.
- Direktlink auf eine Stelle: `https://rimboeck-arnstorf.de/jobs#<id>` (klappt die Stelle auf).

## Vor dem Mergen prüfen

- HTML ist sauber (alle Tags geschlossen), Umlaute korrekt.
- Keine Platzhalter, keine erfundenen Angaben.
- Es wurde keine geschützte Datei verändert.
