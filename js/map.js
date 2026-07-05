/* ===========================================================
   KARTEN-LOGIK
   -----------------------------------------------------------
   Diese Datei musst du normalerweise NICHT bearbeiten.
   Sie liest einfach die Liste aus "locations.js" aus und
   setzt automatisch fuer jeden Eintrag einen Marker auf die
   Karte. Wenn du einen neuen Ort willst, trage ihn in
   js/locations.js ein – hier musst du nichts aendern.
   =========================================================== */

document.addEventListener("DOMContentLoaded", function () {

  // Karte initialisieren, Startansicht zentriert auf Island
  const karte = L.map("karte", {
    center: [64.9631, -19.0208],
    zoom: 6,
    minZoom: 5,
    maxZoom: 17,
    scrollWheelZoom: true
  });

  // Topographische Kartenkacheln mit Hoehenlinien und den grossen
  // Strassen Islands (u.a. Ringstrasse) zur besseren Orientierung
  L.tileLayer("https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png", {
    attribution:
      'Karte: &copy; <a href="https://opentopomap.org">OpenTopoMap</a> ' +
      '(<a href="https://creativecommons.org/licenses/by-sa/3.0/">CC-BY-SA</a>), ' +
      'Kartendaten: &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>-Mitwirkende, SRTM',
    subdomains: "abc",
    maxZoom: 17
  }).addTo(karte);

  // Eigenes, minimalistisches Pin-Symbol fuer die Marker
  const ortIcon = L.divIcon({
    className: "ort-marker",
    html: '<div class="pin"></div>',
    iconSize: [22, 22],
    iconAnchor: [11, 22],
    popupAnchor: [0, -22]
  });

  // Fuer jeden Ort aus locations.js einen Marker anlegen
  LOCATIONS.forEach(function (ort) {
    const marker = L.marker([ort.lat, ort.lng], { icon: ortIcon }).addTo(karte);

    const popupHtml =
      '<div class="popup-inhalt">' +
      "<h3>" + ort.name + "</h3>" +
      "<p>" + ort.teaser + "</p>" +
      '<a class="popup-button" href="' + ort.url + '">Mehr erfahren →</a>' +
      "</div>";

    marker.bindPopup(popupHtml);

    // Dauerhaft sichtbares Schlagwort-Label ueber dem Pin (z.B. "Wasserfall").
    // Wird aus dem Feld "label" in locations.js befuellt.
    if (ort.label) {
      marker.bindTooltip(ort.label, {
        permanent: true,
        direction: "top",
        className: "orts-label",
        offset: [0, -6]
      });
    }
  });
});
