/* ===========================================================
   LISTE DER ORTE / LOCATIONS
   -----------------------------------------------------------
   HIER traegst du neue Orte ein! Das ist die einzige Datei,
   die du bearbeiten musst, um einen neuen Marker auf der
   Island-Karte hinzuzufuegen.

   So gehst du vor, um einen neuen Ort hinzuzufuegen:

   1. Kopiere einen kompletten Block von "{" bis "}," (z.B. den
      ersten Block unten) und fuege die Kopie VOR der
      schliessenden eckigen Klammer "];" wieder ein.
   2. Passe die Werte an:
      - id:     kurzer, eindeutiger Name ohne Leerzeichen/Umlaute
                (wird intern verwendet, z.B. "myrdalssandur")
      - name:   Name des Ortes, wie er angezeigt werden soll
      - lat:    Breitengrad (Latitude)
      - lng:    Laengengrad (Longitude)
      - label:  1-2 Schlagwoerter, die DAUERHAFT als kleines Label
                direkt ueber dem Pin auf der Karte stehen,
                z.B. "Wasserfall" oder "Hauptstadt"
      - teaser: kurzer Text (1 Satz), der erst beim Anklicken des
                Pins in der Sprechblase (Popup) erscheint
      - url:    Pfad zur zugehoerigen Ortsseite, z.B.
                "locations/mein-neuer-ort.html"
   3. Erstelle die passende HTML-Seite im Ordner "locations/",
      am einfachsten indem du "locations/_vorlage.html" kopierst
      und umbenennst (siehe README.md).

   TIPP zum Herausfinden von lat/lng:
   Oeffne Google Maps im Browser, klicke mit der rechten
   Maustaste auf den gewuenschten Ort -> die Koordinaten stehen
   ganz oben im Rechtsklick-Menü und lassen sich anklicken, um
   sie zu kopieren (Format: "64.1466, -21.9426").
   =========================================================== */

const LOCATIONS = [
  {
    id: "ytri-tunga",
    name: "Der Strand “Ytri Tunga” zum Robbenbeobachten",
    lat: 64.8027317045057,
    lng: -23.080265362040134,
    label: "Tiere",
    teaser: "Strand zum Robbenbeobachten mit Parkplatz",
    url: "locations/ytri-tunga.html"
  },
  {
    id: "illugastadir",
    name: "Naturcamping (Parkplatz) mit Robbenbeobachten",
    lat: 65.61851062913263,
    lng: -20.88693290894568,
    label: "Tiere &amp; Camping",
    teaser: "Robben beobachten fernab der Ringstraße, mit Naturcampingplatz nebenan",
    url: "locations/illugastadir.html"
  },
  {
    id: "hot-tub-gudrunarlaug",
    name: "Der Hot Tub Guðrúnarlaug mit urigem Umkleidesteinhaus",
    lat: 65.24641240910674,
    lng: -21.80527991547758,
    label: "Hot Tub",
    teaser: "Uriges Natur-Hot-Pool mit steinernem Umkleidehaus",
    url: "locations/hot-tub-gudrunarlaug.html"
  },
  {
    id: "hot-tub-hjalteyri",
    name: "Der Hjalteyri Hot Tub am alten Hafen auf einer kleinen Halbinsel",
    lat: 65.85081314390433,
    lng: -18.192798503006323,
    label: "Hot Tub",
    teaser: "Hot Tub direkt am Fjord mit warmer Dusche",
    url: "locations/hot-tub-hjalteyri.html"
  },
  {
    id: "gljufrabui-foss",
    name: "Der Gljúfrabúi Foss - Ein Wasserfall in einem breiten Felsspalt",
    lat: 63.621053777882395,
    lng: -19.98638143829566,
    label: "Wasserfall",
    teaser: "Versteckter Wasserfall in einer engen Felsspalte zum Durchklettern",
    url: "locations/gljufrabui-foss.html"
  },
  {
    id: "selvallafoss",
    name: "Ein Wasserfall hinter dem man entlanggehen kann (Selvallafoss)",
    lat: 64.94746176109474,
    lng: -22.908041153506243,
    label: "Wasserfall",
    teaser: "Kleiner Wasserfall, hinter dem man entlanglaufen kann",
    url: "locations/selvallafoss.html"
  },
  {
    id: "cafe-dalvik",
    name: "Ein süßes Cafe im Ort “Dalvik”, mit klassischem Mittagstisch- Gisli Eirikur Helgi Kaffihûs Bakkabrædra",
    lat: 65.97541016263193,
    lng: -18.525377275927557,
    label: "Cafe",
    teaser: "Gemütliches Café mit täglichem Fischeintopf und Kuchen",
    url: "locations/cafe-dalvik.html"
  },
  {
    id: "hofsos-sundlaug",
    name: "Das Schwimmbad im Ort Hofsos - Hofsos Sundlaug",
    lat: 65.900426148731,
    lng: -19.41113212586723,
    label: "Schwimmbad",
    teaser: "Fjord-Schwimmbad mit Infinity-Pool-Blick",
    url: "locations/hofsos-sundlaug.html"
  },
  {
    id: "cafe-saudarkrokur",
    name: "Kleines Cafe Sauðárkróksbakarí im Ort Sauðárkrókur",
    lat: 65.75047236507156,
    lng: -19.650698544414492,
    label: "Cafe",
    teaser: "Bäckerei mit frischem Gebäck und Supermarkt an der Ringstraße",
    url: "locations/cafe-saudarkrokur.html"
  },
  {
    id: "thelamerkur-sundlaug",
    name: "Schwimmbad Þelamerkur bei Akureyri",
    lat: 65.76911484545192,
    lng: -18.307442407773177,
    label: "Schwimmbad",
    teaser: "Ruhiges Dorf-Schwimmbad mit zwei Hot Tubs",
    url: "locations/thelamerkur-sundlaug.html"
  },
  {
    id: "godafoss",
    name: "Goðafoss",
    lat: 65.74641784419805,
    lng: -17.51898324202779,
    label: "Wasserfall",
    teaser: "Einer der beeindruckendsten Wasserfälle Islands",
    url: "locations/godafoss.html"
  },
  {
    id: "joekulsarlon",
    name: "Jökulsárlón Gletscher Lagune mit Option auf Robbe auf Eisscholle",
    lat: 64.04960584568519,
    lng: -16.18028018943861,
    label: "Lagune und Eisberge",
    teaser: "Gletscherlagune mit treibenden Eisbergen und Robben",
    url: "locations/joekulsarlon.html"
  },
  {
    id: "rentiere-hoefn",
    name: "Rentiere am See nördlich von Höfn",
    lat: 64.10426241025746,
    lng: -16.09661080340809,
    label: "Tiere",
    teaser: "Wilde Rentiere direkt am Straßenrand",
    url: "locations/rentiere-hoefn.html"
  },
  {
    id: "strokkur-geysir",
    name: "Strokkur Geysir im Haukadalur Tal",
    lat: 64.31045843159737,
    lng: -20.30236316180452,
    label: "Geysir / Geothermalgebiet",
    teaser: "Zuverlässiger Geysir mit Eruption alle 10 Minuten",
    url: "locations/strokkur-geysir.html"
  },
  {
    id: "hverarond",
    name: "Geothermalgebiet Hverarönd - aka “stinkende Blubber-Quellen”",
    lat: 65.6680751886709,
    lng: -16.77855096665588,
    label: "Geothermalgebiet",
    teaser: "Blubbernde Schlammtöpfe und Dampfquellen wie auf dem Mars",
    url: "locations/hverarond.html"
  },
  {
    id: "umweg-olafsfjordur",
    name: "Umweg über Ólafsfjörður",
    lat: 66.07109529010444,
    lng: -18.65528022727831,
    label: "Lohnender Umweg",
    teaser: "Ruhige Fjordstraße abseits der Touristenströme",
    url: "locations/umweg-olafsfjordur.html"
  },
  {
    id: "thingvellir",
    name: "Þingvellir Nationalpark und Kontinentalspalte Slifra + Camping",
    lat: 64.27967018883777,
    lng: -21.08687582195961,
    label: "Þingvellir Nationalpark",
    teaser: "Nationalpark auf der Kontinentalgrenze mit Camping",
    url: "locations/thingvellir.html"
  },
  {
    id: "reykjavik",
    name: "Reykjavík",
    lat: 64.146084058285,
    lng: -21.932557458549866,
    label: "Hauptstadt",
    teaser: "Islands Hauptstadt mit Hallgrímskirkja und Rainbow Street",
    url: "locations/reykjavik.html"
  },
  {
    id: "papageientaucher-latrabjarg",
    name: "Papageientaucher in Island",
    lat: 65.50266971728854,
    lng: -24.530238987893593,
    label: "Tiere / Landschaft",
    teaser: "Steile Vogelklippen mit Papageientauchern",
    url: "locations/papageientaucher-latrabjarg.html"
  },
  {
    id: "hot-tub-pollurinn",
    name: "Der Hot Tub Pollurinn in den Westfjorden",
    lat: 65.67772302529605,
    lng: -23.890034010560097,
    label: "Hot Tub",
    teaser: "Einfacher Hot Tub mit Fjordblick in den Westfjorden",
    url: "locations/hot-tub-pollurinn.html"
  },
  {
    id: "dynjandi",
    name: "Der Wasserfall Dynjandi",
    lat: 65.73294865015403,
    lng: -23.198317270158057,
    label: "Wasserfall",
    teaser: "Mächtiger, fächerförmiger Wasserfall in den Westfjorden",
    url: "locations/dynjandi.html"
  },
  {
    id: "asbyrgi",
    name: "Ásbyrgi - die Hufeisenschlucht",
    lat: 66.03316436112932,
    lng: -16.502578382213215,
    label: "Wald (!)",
    teaser: "Hufeisenförmige Schlucht mit ursprünglichem Birkenwald",
    url: "locations/asbyrgi.html"
  },
  {
    id: "fjallakaffi",
    name: "Fjallakaffi - Cafe am Ende der Welt",
    lat: 65.38499096720895,
    lng: -15.87735031682871,
    label: "Cafe",
    teaser: "Gemütliches Café mitten in einsamer Landschaft",
    url: "locations/fjallakaffi.html"
  },
  {
    id: "budararfoss",
    name: "Búðarárfoss - Ein nicht spektakulärer, aber gerade deshalb besonderer Wasserfall",
    lat: 65.08150452726427,
    lng: -14.200129732986483,
    label: "Wasserfall",
    teaser: "Ruhiger, unbekannter Wasserfall abseits der Touristenpfade",
    url: "locations/budararfoss.html"
  },
  {
    id: "vestrahorn",
    name: "Vestrahorn",
    lat: 64.27358219796855,
    lng: -15.008691751508008,
    label: "Aussichtspunkt / Vikinger",
    teaser: "Markanter Berg mit schwarzem Sandstrand auf Stokksnes",
    url: "locations/vestrahorn.html"
  }

  // Neuen Ort hier einfuegen (Block kopieren, siehe Anleitung oben) ...

];
