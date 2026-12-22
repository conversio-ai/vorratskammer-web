// Legt das ganze Programm auf dem Gerät ab. Fassung und Dateiliste trägt der Bau ein (Aufgabe „seite“).
const FASSUNG = 'd7c94311082a227d'
const DATEIEN = ['./', 'bilder/bild_apfel.svg', 'bilder/bild_aubergine.svg', 'bilder/bild_banane.svg', 'bilder/bild_basilikum.svg', 'bilder/bild_blatt.svg', 'bilder/bild_brot.svg', 'bilder/bild_chili.svg', 'bilder/bild_ei.svg', 'bilder/bild_fleisch.svg', 'bilder/bild_kaese.svg', 'bilder/bild_karotte.svg', 'bilder/bild_kartoffel.svg', 'bilder/bild_kat_brot.svg', 'bilder/bild_kat_fleisch_fisch.svg', 'bilder/bild_kat_getraenke.svg', 'bilder/bild_kat_gewuerze.svg', 'bilder/bild_kat_haushalt.svg', 'bilder/bild_kat_konserven.svg', 'bilder/bild_kat_milch_eier.svg', 'bilder/bild_kat_obst_gemuese.svg', 'bilder/bild_kat_sonstiges.svg', 'bilder/bild_kat_suesses.svg', 'bilder/bild_kat_tiefkuehl.svg', 'bilder/bild_kat_trocken.svg', 'bilder/bild_knoblauch.svg', 'bilder/bild_milch.svg', 'bilder/bild_nudeln.svg', 'bilder/bild_paprika.svg', 'bilder/bild_petersilie.svg', 'bilder/bild_salat.svg', 'bilder/bild_tomate.svg', 'bilder/bild_zitrone.svg', 'bilder/bild_zucchini.svg', 'bilder/bild_zwiebel.svg', 'bilder/ic_einstellungen.svg', 'bilder/ic_haken.svg', 'bilder/ic_hinzufuegen.svg', 'bilder/ic_scan.svg', 'bilder/ic_tab_einkauf.svg', 'bilder/ic_tab_plan.svg', 'bilder/ic_tab_rezepte.svg', 'bilder/ic_tab_vorrat.svg', 'bilder/ic_zurueck.svg', 'manifest.webmanifest', 'stil.css', 'symbol-180.png', 'symbol-192.png', 'symbol-512.png', 'vorratskammer-web.mjs']
const LAGER = 'vorratskammer-' + FASSUNG

// Nur in dieser Fassung: sofort übernehmen, weil 0.1.0 sich nicht bedienen ließ
self.addEventListener('install', () => self.skipWaiting())
self.addEventListener('install', e => e.waitUntil(
  caches.open(LAGER).then(l => l.addAll(DATEIEN.map(d => new Request(d, { cache: 'reload' }))))))

self.addEventListener('activate', e => e.waitUntil(
  caches.keys()
    .then(k => Promise.all(k.filter(n => n.startsWith('vorratskammer-') && n !== LAGER).map(n => caches.delete(n))))
    .then(() => self.clients.claim())))

self.addEventListener('message', e => { if (e.data === 'uebernimm') self.skipWaiting() })

// Nur aus der abgelegten Fassung antworten: So passen alle Dateien immer zusammen
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url)
  if (e.request.method !== 'GET' || url.origin !== self.location.origin) return
  const ziel = e.request.mode === 'navigate' ? './' : e.request
  e.respondWith(caches.open(LAGER).then(l => l.match(ziel, { ignoreSearch: true })).then(a => a || fetch(e.request)))
})
