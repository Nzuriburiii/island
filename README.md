# Island-Reiseführer

Eine private Homepage mit einer Islandkarte, auf der du Orte markieren kannst. Ein Klick auf einen Ort öffnet eine eigene Seite mit Fotos, Beschreibungstext und einem Google-Maps-Kartenausschnitt.

Es ist **keine Installation, kein Programm und kein Internet-Baukasten nötig** – die Seite besteht nur aus normalen Dateien (HTML, CSS, JavaScript), die du direkt im Browser öffnen und mit Notepad++ bearbeiten kannst.

## Inhaltsverzeichnis

- [Überblick über die Dateien](#überblick-über-die-dateien)
- [Seite lokal testen](#seite-lokal-testen)
- [Neuen Ort hinzufügen](#neuen-ort-hinzufügen)
- [Eigene Fotos einfügen](#eigene-fotos-einfügen)
- [Mehrere Orte per Textdatei anlegen](#mehrere-orte-per-textdatei-anlegen)
- [Farben/Design anpassen](#farbendesign-anpassen)
- [Veröffentlichen mit GitHub Pages](#veröffentlichen-mit-github-pages)
- [Änderungen später aktualisieren](#änderungen-später-aktualisieren)

## Überblick über die Dateien

```
island-reisefuehrer/
├── index.html              ← Startseite mit der Islandkarte
├── allgemeines.html         ← Seite mit allgemeinen Island-Reisetipps
├── css/style.css            ← Aussehen/Design der ganzen Seite
├── js/locations.js          ← HIER trägst du neue Orte ein
├── js/map.js                 ← Kartenlogik (normalerweise nicht anfassen)
├── locations/
│   ├── _vorlage.html        ← Vorlage für eine neue Ortsseite (kopieren!)
│   └── ... (eine Datei je Ort, z.B. reykjavik.html, godafoss.html, ...)
├── Fotos/                     ← hier legst du deine eigenen Fotos ab
└── README.md                 ← diese Anleitung
```

Die Seite `allgemeines.html` ist ein Sonderfall: keine einzelne Location, sondern eine allgemeine Info-Seite (Straßenzustand, Wetter, Tanken, Bezahlen etc.). Sie wird nicht über `js/locations.js` eingebunden, sondern über einen eigenen, größeren Button auf der Karte (Label „Allgemeine Infos", in der Mitte von Island). Dieser Button ist fest in `js/map.js` eingetragen (ganz unten, deutlich kommentiert) – falls du ihn verschieben oder umbenennen willst, findest du ihn dort.

## Seite lokal testen

Am einfachsten: Doppelklicke einfach auf **`index.html`** – die Seite öffnet sich in deinem Standard-Browser (Chrome, Edge, Firefox …).

Wichtig: Für die Kartenkacheln (das eigentliche Kartenbild) brauchst du dabei eine **Internetverbindung**, da diese live von einem Kartendienst geladen werden. Deine eigenen Inhalte (Texte, Orte, Fotos) funktionieren aber unabhängig davon.

Wenn du etwas in einer Datei geänderthast: Datei speichern, dann im Browser die Seite einfach neu laden (F5).

## Neuen Ort hinzufügen

Zwei Schritte sind nötig – eine neue **Ortsseite** anlegen und einen **Marker** dafür eintragen.

**1. Ortsseite anlegen**

1. Öffne den Ordner `locations`.
2. Kopiere die Datei `_vorlage.html` (Rechtsklick → Kopieren, dann Einfügen).
3. Benenne die Kopie um, z. B. `myrdalssandur.html` (keine Leerzeichen oder Umlaute im Dateinamen verwenden).
4. Öffne die neue Datei mit Notepad++ (Rechtsklick auf die Datei → „Öffnen mit“ → Notepad++).
5. Ersetze die Texte in `[ECKIGEN KLAMMERN]`. Die zu ändernden Bereiche sind im Quelltext deutlich mit `HIER ÄNDERN` markiert.
6. Speichern (Strg+S).

**2. Marker auf der Karte eintragen**

1. Öffne `js/locations.js` mit Notepad++.
2. Kopiere einen kompletten Eintrag (von `{` bis `},`) und füge ihn vor der letzten `];`-Zeile wieder ein.
3. Trage `id`, `name`, `lat`, `lng`, `label`, `teaser` und `url` ein:
   - `label`: 1–2 Schlagwörter, die dauerhaft als kleines Label über dem Pin auf der Karte stehen (z. B. „Wasserfall“).
   - `teaser`: der etwas längere Text, der erst erscheint, wenn man den Pin anklickt.
   - `url` zeigt auf deine neue Datei, z. B. `"locations/myrdalssandur.html"`.
4. Speichern.

Die Koordinaten (`lat`/`lng`) findest du in Google Maps: Rechtsklick auf den gewünschten Ort → die angezeigten Zahlen anklicken, um sie zu kopieren.

Öffne danach `index.html` neu im Browser – der neue Marker sollte erscheinen.

## Eigene Fotos einfügen

Jede Ortsseite hat Platz für genau **ein** Foto (bewusst schlicht gehalten).

1. Lege dein Foto im Ordner `Fotos` ab (nach dem Schema `foto1.jpg`, `foto2.jpg`, … – welche Nummer zu welchem Ort gehört, steht bereits im `<img>`-Tag jeder Ortsseite).
2. Fertig – sobald die Datei im `Fotos`-Ordner liegt, wird sie automatisch angezeigt, du musst am Code nichts mehr ändern.
3. Willst du ein Foto manuell verlinken (z. B. bei einer komplett neuen Ortsseite), trägst du in der Ortsseite ein:
   ```html
   <img src="../Fotos/foto22.jpg" alt="Mýrdalssandur">
   ```

Tipp: Fotos möglichst nicht riesig hochladen (ideal sind Dateigrößen bis ca. 1–2 MB pro Foto), damit die Seite auch mit Handy-Internet im Urlaub schnell lädt.

## Mehrere Orte per Textdatei anlegen

Wenn du mir eine ausgefüllte Textdatei nach der vorgegebenen Vorlage schickst, kann ich daraus in einem Rutsch mehrere fertige Ortsseiten samt Karten-Markern für dich erstellen. Die Vorlage und das genaue Format bekommst du separat als Datei `location-vorlage.txt`.

## Farben/Design anpassen

Ganz oben in `css/style.css` gibt es einen Block `:root { ... }` mit den wichtigsten Farben als Variablen (z. B. `--farbe-akzent`). Wenn du dort einen Farbwert änderst, ändert sich automatisch das Aussehen der ganzen Seite.

Die Kartenkacheln selbst (das topographische Kartenbild mit Höhenlinien und den großen Straßen Islands) kommen von einem externen, kostenlosen Kartendienst (OpenTopoMap) und lassen sich nicht über die CSS-Farben verändern.

## Veröffentlichen mit GitHub Pages

Damit auch dein Bekannter/deine Bekannte die Seite im Urlaub übers Handy erreichen kann, veröffentlichst du sie kostenlos mit GitHub Pages:

1. Gehe auf [github.com](https://github.com) und erstelle ein kostenloses Konto (falls noch nicht vorhanden).
2. Klicke oben rechts auf das **„+“** und dann auf **„New repository“**.
3. Vergib einen Namen, z. B. `island-reisefuehrer`, wähle **„Public“** und klicke auf **„Create repository“**.
4. Klicke auf der neuen Repository-Seite auf **„uploading an existing file“** (bzw. „Add file“ → „Upload files“).
5. Ziehe **alle Dateien und Ordner** dieses Projekts (also `index.html`, die Ordner `css`, `js`, `locations`, `img`, sowie `README.md`) in das Upload-Feld und klicke auf **„Commit changes“**.
6. Gehe oben im Repository auf **„Settings“** → im linken Menü auf **„Pages“**.
7. Wähle unter „Branch“ den Eintrag **„main“** und als Ordner **„/ (root)“**, dann auf **„Save“** klicken.
8. Nach ca. 1–2 Minuten ist die Seite erreichbar unter:
   `https://DEIN-BENUTZERNAME.github.io/island-reisefuehrer/`

Diese Adresse kannst du dann teilen bzw. als Lesezeichen aufs Handy legen.

## Änderungen später aktualisieren

Wenn du nach der Veröffentlichung neue Orte hinzufügst oder Texte änderst:

1. Bearbeite die Dateien lokal wie gewohnt (siehe oben) und teste sie über `index.html`.
2. Gehe in dein Repository auf GitHub, öffne die geänderte Datei, klicke auf das Stift-Symbol („Edit“) bzw. lade sie über „Add file“ → „Upload files“ erneut hoch.
3. GitHub fragt automatisch, ob die bestehende Datei überschrieben werden soll – bestätigen.
4. Nach kurzer Zeit ist die Änderung online sichtbar.

---

Bei Fragen oder wenn du beim Einrichten von GitHub Pages Unterstützung brauchst, meld dich einfach – ich helfe gerne Schritt für Schritt weiter.
