/* ============================================================================
   sky.js - "niebo-zegar", signature move strony Zosi i Piotrka.

   Jedno niebo nad cala strona. Pozycja scrolla to godzina dnia wesela
   (13:00 -> 02:00). Ta godzina rzadzi gruntem swiata i ta sama godzina
   przestawia inkaust strony z dziennego na nocny.

   Grunt jest fotograficzny: piec plansz tego samego kadru jeziora o pieciu
   porach dnia, przenikanych przez assets/photo-world.js wedlug --sky-hour
   (manifest w PHOTO-WORLD.md). Ten plik nie rysuje juz slonca, tafli, brzegu
   ani gwiazd - plansze niosa je same. Zostaje przy tym, co bylo tu zawsze
   najwazniejsze: liczy godzine i przewraca role kolorow.

   Engine scrollcraft.js NIE jest ruszany. Ten plik jest wlasnym JS strony.

   ---------------------------------------------------------------------------
   JAK SEKCJA DEKLARUJE SWOJA GODZINE
   ---------------------------------------------------------------------------
     <section data-sky-hours="14.0 16.6">          skrot: 0 -> 14:00, 1 -> 16:36
     <section data-sky-stops="0:16.7 0.55:19.75 1:20.25">   pelna kontrola

   f (ulamek przed dwukropkiem) to wlasny zasieg scrolla sekcji:
     - akt pinowany (data-sc-act="pin"/"scrub"/"pan"): f == jego --sc-p
     - sekcja flow: f = 0 gdy gorna krawedz sekcji dotknie gory okna,
                    f = 1 gdy dolna krawedz dotknie gory okna
   Godziny musza rosnac wzdluz dokumentu. sky.js sortuje i przycina.

   ---------------------------------------------------------------------------
   CO PUBLIKUJE NA :root
   ---------------------------------------------------------------------------
     --sky-t      0..1    postep calej strony (wygladzony)
     --sky-hour   13..26  godzina dnia wesela (26 = 02:00)
     --sky-alt    1..-0.5 wysokosc slonca (0 = linia horyzontu)
     --sky-glow   0..1    luna zachodu, szczyt ok. 19:50
     --sky-night  0..1    noc, steruje gwiazdami
     --sky-flip   0..1    przejscie inkaustu dzien -> noc (godziny 19:40 - 19:52)
     --sky-px/py  -1..1   wskaznik myszy (0 bez fine pointer i przy reduced motion)
     --sky-sun-x/-y       pozycja tarczy slonca w vw / vh
     --sky-top/-mid/-hor/-water/-deep/-shape   kolory swiata
   oraz nadpisuje role kolorow: --sc-ink, --sc-ink-soft, --sc-surface,
   --sc-accent, --sc-accent-ink, --w-veil, --w-veil-soft.

   API dla sekcji:
     Sky.state                       {t, hour, alt, glow, night, flip}
     Sky.subscribe(fn) -> unsubscribe   fn(state) przy zmianie godziny
     Sky.measure()                   przemierz kotwice (po zmianie tresci)
   ========================================================================== */

(function (global) {
  'use strict';

  var DOC = document.documentElement;
  var MIN_HOUR = 13.0;
  var MAX_HOUR = 26.0;
  var HORIZON_VH = 62;          /* zgodne z --w-horizon w theme.css */

  var reduce = global.matchMedia &&
               global.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var finePointer = global.matchMedia &&
               global.matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* ---------------------------------------------------------------- kolory */

  function hex(h) {
    h = h.replace('#', '');
    return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
  }
  function mix(a, b, t) {
    return [
      Math.round(a[0] + (b[0] - a[0]) * t),
      Math.round(a[1] + (b[1] - a[1]) * t),
      Math.round(a[2] + (b[2] - a[2]) * t)
    ];
  }
  function rgb(c) { return 'rgb(' + c[0] + ',' + c[1] + ',' + c[2] + ')'; }
  function rgba(c, a) { return 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',' + a + ')'; }

  /* Klatki nieba. Kazda to godzina i szesc kolorow swiata. */
  var SKY = [
    { h: 13.0, top: '#79a6ce', mid: '#bfcfd6', hor: '#f3e6c9', water: '#63859a', deep: '#3f5f74', shape: '#4a3a2a' },
    { h: 16.8, top: '#86a2c0', mid: '#dccfb6', hor: '#f8dfae', water: '#6c8496', deep: '#42596c', shape: '#463427' },
    { h: 19.2, top: '#6e7fae', mid: '#ebb07e', hor: '#fdd08a', water: '#6e6e92', deep: '#3c4064', shape: '#3f2b2c' },
    { h: 19.9, top: '#4a3f76', mid: '#d9673c', hor: '#ffb05f', water: '#59456e', deep: '#2c2246', shape: '#33202f' },
    { h: 20.8, top: '#2a2352', mid: '#7c3f5e', hor: '#c05b3f', water: '#33294f', deep: '#1d1836', shape: '#221733' },
    { h: 22.0, top: '#171a3e', mid: '#2a2350', hor: '#57376a', water: '#1c1838', deep: '#121026', shape: '#120d22' },
    { h: 26.0, top: '#0d1030', mid: '#191940', hor: '#33254e', water: '#12122c', deep: '#0a0a1e', shape: '#0b0818' }
  ];
  var KEYS = ['top', 'mid', 'hor', 'water', 'deep', 'shape'];
  SKY.forEach(function (f) { KEYS.forEach(function (k) { f[k + '_'] = hex(f[k]); }); });

  /* Inkaust ma dwa przystanki, bo strona przechodzi z jasnego gruntu na ciemny.
     Jeden odcien pomaranczu, dwie jasnosci - tyle, ile pozwala taste.md. */
  var INK_DAY = hex('#3b2417'), INK_NIGHT = hex('#f7eee2');
  var SOFT_DAY = hex('#6e4e3a'), SOFT_NIGHT = hex('#cbb39c');
  var ACC_DAY = hex('#b2521e'), ACC_NIGHT = hex('#f0b45e');
  var ACCINK_DAY = hex('#fff7ec'), ACCINK_NIGHT = hex('#241436');
  var VEIL_DAY = hex('#fff7eb'), VEIL_NIGHT = hex('#140e26');

  /* Kolor pasa swiatla (--w-haze). NIE biel i NIE czern: wyprowadzany z barw
     nieba tej samej godziny. W dzien to horyzont podniesiony o jedna trzecia
     ku swiatlu, czyli mgielka nad woda; w nocy to glebia nieba sciagnieta
     o jedna trzecia w dol, czyli ten sam granat, tylko ciemniejszy. Dzieki temu
     pas nigdy nie wprowadza koloru, ktorego nie ma na planszy, i czyta sie jak
     pogoda, a nie jak podklad. */
  var HAZE_LIGHT = hex('#fffaf1'), HAZE_DARK = hex('#05060f');

  /* ------------------------------------------------------------- pomocnicze */

  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function clamp01(v) { return clamp(v, 0, 1); }
  function smoothstep(a, b, x) {
    if (b === a) return x < a ? 0 : 1;
    var t = clamp01((x - a) / (b - a));
    return t * t * (3 - 2 * t);
  }
  function lerp(a, b, t) { return a + (b - a) * t; }

  function absTop(el) {
    var y = 0;
    var node = el;
    while (node) { y += node.offsetTop || 0; node = node.offsetParent; }
    return y;
  }

  /* --------------------------------------------------------------- kotwice */

  var anchors = [];   /* [{y, h}] posortowane po y, godziny niemalejace */
  var docH = 0;

  function collect() {
    anchors = [];
    var vh = global.innerHeight || 1;
    var nodes = document.querySelectorAll('[data-sky-hours], [data-sky-stops]');

    Array.prototype.forEach.call(nodes, function (el) {
      var stops = [];
      var shorthand = el.getAttribute('data-sky-hours');
      var full = el.getAttribute('data-sky-stops');

      if (shorthand) {
        var pair = shorthand.trim().split(/\s+/).map(parseFloat);
        if (pair.length >= 2 && !isNaN(pair[0]) && !isNaN(pair[1])) {
          stops.push([0, pair[0]], [1, pair[1]]);
        }
      }
      if (full) {
        full.trim().split(/\s+/).forEach(function (tok) {
          var bits = tok.split(':');
          var f = parseFloat(bits[0]), h = parseFloat(bits[1]);
          if (!isNaN(f) && !isNaN(h)) stops.push([clamp01(f), h]);
        });
      }
      if (!stops.length) return;

      var act = el.getAttribute('data-sc-act');
      var pinned = act === 'pin' || act === 'scrub' || act === 'pan' ||
                   el.classList.contains('sc-act--pinned');
      var top = absTop(el);
      var height = el.offsetHeight || 0;
      var len = pinned ? Math.max(height - vh, 1) : Math.max(height, 1);

      stops.forEach(function (s) {
        anchors.push({ y: top + s[0] * len, h: s[1] });
      });
    });

    anchors.sort(function (a, b) { return a.y - b.y; });
    for (var i = 1; i < anchors.length; i++) {
      if (anchors[i].h < anchors[i - 1].h) anchors[i].h = anchors[i - 1].h;
    }
    docH = DOC.scrollHeight;
  }

  function hourAt(y) {
    var n = anchors.length;
    if (!n) {
      /* Bez kotwic: liniowo przez cala strone. Szkielet dziala zanim
         sekcje trafia do markerow. */
      var max = Math.max(DOC.scrollHeight - global.innerHeight, 1);
      return lerp(MIN_HOUR, MAX_HOUR, clamp01(y / max));
    }
    if (y <= anchors[0].y) return anchors[0].h;
    if (y >= anchors[n - 1].y) return anchors[n - 1].h;
    for (var i = 1; i < n; i++) {
      if (y <= anchors[i].y) {
        var a = anchors[i - 1], b = anchors[i];
        var span = b.y - a.y;
        return span <= 0 ? b.h : lerp(a.h, b.h, (y - a.y) / span);
      }
    }
    return anchors[n - 1].h;
  }

  /* Wektorowego pola gwiazd tu juz nie ma. Plansza nocna (lake-2300) niesie
     wlasne, gestsze i prawdziwe, wraz ze smuga Drogi Mlecznej; nalozenie na nia
     130 kolek SVG czytalo sie jak podwojna ekspozycja. Ta sama decyzja dotyczy
     tarczy slonca, tafli, dalszego brzegu i trzcin: kazde z nich jest juz
     w kadrze zdjecia, a dwie tarcze slonca to blad, ktory widac natychmiast. */

  /* ------------------------------------------------------------------ stan */

  var state = { t: 0, hour: MIN_HOUR, alt: 1, glow: 0, night: 0, flip: 0 };
  var targetHour = MIN_HOUR, targetT = 0;
  var px = 0, py = 0, tpx = 0, tpy = 0;
  var subs = [];
  var lastPublished = -99;
  var frames = 0;
  var clockEls = [];
  var mounted = false;

  function publish(force) {
    var s = DOC.style;
    var h = state.hour;

    /* --- interpolacja klatek nieba --------------------------------------- */
    var i = 0;
    while (i < SKY.length - 2 && h > SKY[i + 1].h) i++;
    var a = SKY[i], b = SKY[i + 1];
    var t = clamp01((h - a.h) / (b.h - a.h));
    for (var k = 0; k < KEYS.length; k++) {
      var key = KEYS[k];
      s.setProperty('--sky-' + key, rgb(mix(a[key + '_'], b[key + '_'], t)));
    }

    /* --- slonce ----------------------------------------------------------- */
    var sunX = lerp(62, 29, clamp01((h - 13.0) / (20.6 - 13.0)));
    var sunY;
    if (h < 19.2) sunY = lerp(14, 48, clamp01((h - 13.0) / (19.2 - 13.0)));
    else if (h < 19.75) sunY = lerp(48, HORIZON_VH, clamp01((h - 19.2) / 0.55));
    else sunY = lerp(HORIZON_VH, 84, clamp01((h - 19.75) / 1.25));
    s.setProperty('--sky-sun-x', sunX.toFixed(2) + 'vw');
    s.setProperty('--sky-sun-y', sunY.toFixed(2) + 'vh');

    state.alt = h < 19.75
      ? 1 - clamp01((h - 13.0) / (19.75 - 13.0))
      : -clamp01((h - 19.75) / 1.6) * 0.5;
    state.glow = smoothstep(18.2, 19.85, h) * (1 - smoothstep(19.95, 21.4, h));
    state.night = smoothstep(19.7, 21.4, h);
    /* Przewrot inkaustu jest PRZEWROTEM, nie roztapianiem. Kazde plynne
       przejscie z sepii na kosc prowadzi przez srodek jasnosci, a w tym srodku
       ani jeden kolor tekstu nie utrzyma 4.5:1 nad zadnym tlem. Wczesniej to
       okno bylo szerokie (19.66 - 19.86, czyli ok. 11% aktu zachodu) i placilo
       za nie puste okno w kopii. Teraz trwa 0.16 godziny wesela, ok. 3% aktu:
       niebo nadal zachodzi powoli, a inkaust przewraca sie jednym ruchem tuz
       przed tym, jak tarcza dotknie wody. Dzieki temu wpisy moga zostac na
       scenie przez caly szczyt. */
    state.flip = smoothstep(19.58, 19.74, h);

    s.setProperty('--sky-hour', h.toFixed(3));
    s.setProperty('--sky-t', state.t.toFixed(4));
    s.setProperty('--sky-alt', state.alt.toFixed(3));
    s.setProperty('--sky-glow', state.glow.toFixed(3));
    s.setProperty('--sky-night', state.night.toFixed(3));
    s.setProperty('--sky-flip', state.flip.toFixed(3));

    /* --- inkaust i welon: dwa przystanki, przeskok w oknie zachodu -------- */
    var f = state.flip;
    s.setProperty('--sc-ink', rgb(mix(INK_DAY, INK_NIGHT, f)));
    s.setProperty('--sc-ink-soft', rgb(mix(SOFT_DAY, SOFT_NIGHT, f)));
    s.setProperty('--sc-accent', rgb(mix(ACC_DAY, ACC_NIGHT, f)));
    s.setProperty('--sc-accent-ink', rgb(mix(ACCINK_DAY, ACCINK_NIGHT, f)));
    var veil = mix(VEIL_DAY, VEIL_NIGHT, f);
    /* Gestosc welonu rosnie dokladnie w oknie przeskoku, zeby kontrast nie
       usiadl w polowie przejscia. */
    var bump = 1 - Math.abs(f - 0.5) * 2;
    s.setProperty('--w-veil', rgba(veil, (0.74 + bump * 0.16).toFixed(3)));
    s.setProperty('--w-veil-soft', rgba(veil, (0.34 + bump * 0.16).toFixed(3)));
    s.setProperty('--sc-surface', rgba(veil, 0.86));
    /* Papier (.w-panel) jest KARTA, a nie welonem, i jako jedyny na stronie ma
       prawo miec krawedz. Skoro ma, to niech naprawde niesie: przy kryciu 0.74
       zdjecie przebijalo przez karte na tyle, ze przygaszony inkaust siadal do
       4.2:1. Papier jest wiec gestszy od welonu i nie zalezy od jego gestosci. */
    s.setProperty('--w-paper', rgba(veil, 0.93));

    /* Pas swiatla: nieprzezroczysty kolor, krycie ustawia CSS. Dzien bierze
       horyzont, noc glebie nieba - obie barwy sa juz na planszy. */
    var hazeDay = mix(mix(a.hor_, b.hor_, t), HAZE_LIGHT, 0.34);
    var hazeNight = mix(mix(a.deep_, b.deep_, t), HAZE_DARK, 0.4);
    s.setProperty('--w-haze', rgb(mix(hazeDay, hazeNight, f)));
    s.setProperty('--sc-canvas', rgb(mix(a.hor_, b.hor_, t)));

    /* --- zegar w chrome --------------------------------------------------- */
    var hh = Math.floor(h) % 24;
    var mm = Math.floor((h - Math.floor(h)) * 60);
    var label = (hh < 10 ? '0' : '') + hh + ':' + (mm < 10 ? '0' : '') + mm;
    for (var c = 0; c < clockEls.length; c++) {
      if (clockEls[c].textContent !== label) clockEls[c].textContent = label;
    }

    if (force || Math.abs(h - lastPublished) > 0.01) {
      lastPublished = h;
      for (var n = 0; n < subs.length; n++) {
        try { subs[n](state); } catch (e) { /* sekcja nie moze zabic petli */ }
      }
    }
  }

  function frame() {
    frames++;
    if (frames % 30 === 0 && DOC.scrollHeight !== docH) collect();

    var y = global.scrollY || global.pageYOffset || 0;
    var max = Math.max(DOC.scrollHeight - global.innerHeight, 1);
    targetT = clamp01(y / max);
    targetHour = clamp(hourAt(y), MIN_HOUR, MAX_HOUR);

    var rate = reduce ? 1 : 0.14;
    state.hour += (targetHour - state.hour) * rate;
    state.t += (targetT - state.t) * rate;

    if (Math.abs(targetHour - state.hour) < 0.0005) state.hour = targetHour;
    if (Math.abs(targetT - state.t) < 0.0005) state.t = targetT;

    if (finePointer && !reduce) {
      px += (tpx - px) * 0.08;
      py += (tpy - py) * 0.08;
      DOC.style.setProperty('--sky-px', px.toFixed(4));
      DOC.style.setProperty('--sky-py', py.toFixed(4));
    }

    publish(false);
    global.requestAnimationFrame(frame);
  }

  /* ------------------------------------------------------------------ mount */

  function mount() {
    if (mounted) return api;
    mounted = true;

    clockEls = Array.prototype.slice.call(document.querySelectorAll('[data-sky-clock]'));

    collect();

    if (finePointer && !reduce) {
      global.addEventListener('pointermove', function (e) {
        tpx = clamp((e.clientX / global.innerWidth) * 2 - 1, -1, 1);
        tpy = clamp((e.clientY / global.innerHeight) * 2 - 1, -1, 1);
      }, { passive: true });
    }

    global.addEventListener('resize', collect, { passive: true });
    global.addEventListener('orientationchange', collect, { passive: true });
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(collect);
    }

    /* Pierwsza klatka bez wygladzania, zeby strona nie startowala od 13:00
       kiedy przegladarka przywrocila pozycje scrolla. */
    state.hour = clamp(hourAt(global.scrollY || 0), MIN_HOUR, MAX_HOUR);
    state.t = clamp01((global.scrollY || 0) /
              Math.max(DOC.scrollHeight - global.innerHeight, 1));
    publish(true);

    global.requestAnimationFrame(frame);
    return api;
  }

  var api = {
    mount: mount,
    measure: collect,
    state: state,
    hour: function () { return state.hour; },
    subscribe: function (fn) {
      if (typeof fn !== 'function') return function () {};
      subs.push(fn);
      try { fn(state); } catch (e) { /* nic */ }
      return function () {
        var i = subs.indexOf(fn);
        if (i > -1) subs.splice(i, 1);
      };
    }
  };

  global.Sky = api;
})(window);
