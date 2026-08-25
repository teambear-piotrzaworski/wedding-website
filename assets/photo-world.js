/* ============================================================================
   photo-world.js - fotograficzny grunt nieba-zegara.

   Piec plansz tego samego kadru mazurskiego jeziora (assets/photo/, manifest
   w PHOTO-WORLD.md) lezy w .sky jako stos. Ten plik robi trzy rzeczy i nic
   poza nimi:

     1. przenika plansze kryciem wedlug godziny nieba-zegara (Sky.subscribe),
     2. chowa warstwy, ktorych w danej chwili nie widac,
     3. doklada pliki z wyprzedzeniem, zeby zadna plansza nie doklejala sie
        w polowie swojego aktu.

   Silnik scrollcraft.js NIE jest ruszany. assets/sky.js tez nie: godziny,
   inkaust i welon nadal ida stamtad, tutaj jest wylacznie grunt pod nimi.

   ---------------------------------------------------------------------------
   STOS, NIE PARA
   ---------------------------------------------------------------------------
   Plansza nizsza nie wygasza sie, kiedy wchodzi wyzsza. Kazda wyzsza po prostu
   dochodzi do krycia 1 i tak zostaje, przykrywajac wszystko pod soba. Dzieki
   temu w danej chwili czesciowo przezroczysta jest najwyzej JEDNA warstwa,
   wiec przenikanie nie prowadzi przez chwile, w ktorej obie sa polprzezroczyste
   i suma jasnosci siada. Zero szwow, zero spadku jasnosci miedzy planszami.

   ---------------------------------------------------------------------------
   KOTWICE CROSSFADE (godziny nieba-zegara)
   ---------------------------------------------------------------------------
     plansza      trzyma sama          przenika do nastepnej
     lake-1330    13.00 - 14.90        14.90 -> 16.30
     lake-1630    16.30 - 17.80        17.80 -> 19.55
     lake-1945    19.55 - 19.76        19.76 -> 20.34     <- SZCZYT
     lake-2100    20.34 - 21.80        21.80 -> 22.90
     lake-2300    22.90 - 26.00        koniec

   Lancuch jest dopasowany do przydzialu godzin z index.html i do mechaniki
   aktu zachodu, a nie rozlozony rownomiernie:

   - Hero (13.15 - 13.55), miejsce (13.6 - 13.9) i karta jedzenia
     (13.95 - 14.45) stoja na czystej planszy 13:30. Pierwsze trzy ekrany nie
     przenikaja, tylko sa; karta jest jasnym papierem na dziennym niebie.
   - Harmonogram (14.6 - 16.6) dostaje przenikanie w srodku (14.90 -> 16.30),
     wiec popoludnie realnie ciepleje pod wpisami planu i konczy sie na zlotej
     planszy, zanim zacznie sie akt zachodu.
   - Akt zachodu ma stops 0:16.7 0.55:19.75 1:20.25, wiec przenikanie
     17.80 -> 19.55 to p od 0.198 do 0.514. Plansza szczytowa dochodzi do pelni
     wewnatrz ciszy aktu (p 0.40 - 0.56) i jest w 100 procentach obecna przez
     cala kulminacje: tarcza dotyka wody na p 0.55, czyli o godzinie 19.75.
   - Wygaszanie zachodu startuje na 19.76, czyli dokladnie tam, gdzie konczy sie
     cisza i wraca kopia. To jest cala pointa nowego lancucha. Inkaust przewraca
     sie w sky.js na godzinach 19.58 - 19.74 (p 0.519 - 0.548), czyli jeszcze
     w ciszy; od 19.76 inkaust jest juz jasny, wiec grunt MUSI od tej samej
     chwili isc w ciemny. Manifest zakladal start na 19.80, ale liczyl go pod
     szersze okno przewrotu (19.66 - 19.86) i dluzsza cisze (p 0.50 - 0.68);
     po skroceniu przewrotu 19.80 zostawialo cztery setne godziny, w ktorych
     jasna kopia siedzi na planszy o luminancji 181 bez ani jednego procenta
     zmierzchu pod soba.
   - Noc zaczyna sie na czystej planszy zmierzchu, a pelna noc gwiazdzista
     wchodzi w srodku aktu 5: gwiazdy pojawiaja sie pod wpisami wieczoru,
     nie przed nimi.
   - Menu, informacje i potwierdzenie stoja na jednej, nieruchomej planszy
     nocnej. Strona konczy sie, a nie gasnie.

   ---------------------------------------------------------------------------
   LADOWANIE
   ---------------------------------------------------------------------------
   Plansza 13:30 ma zwykly src w HTML plus <link rel="preload"> w <head>, wiec
   jest natychmiast i dziala bez JS. Pozostale cztery czekaja w data-src /
   data-srcset i wchodzia po przekroczeniu progu "warm", z wyprzedzeniem rzedu
   godziny nieba-zegara przed swoja kotwica. Plansza szczytowa dostaje prog
   14.00, czyli wejscie w karte jedzenia: akt zachodu ma 3.2 vh i jest
   najdluzszy na stronie, a plansza, ktora doklei sie w jego polowie, zabija
   szczyt.
   ========================================================================== */

(function (global) {
  'use strict';

  /* from/to: okno przenikania w godzinach nieba-zegara.
     warm:    godzina, od ktorej wolno pobrac plik.
     Plansza 0 jest gruntem bazowym: zawsze krycie 1, zawsze zaladowana. */
  var PLATES = [
    { from: 0,     to: 0,     warm: 0     },   /* lake-1330 */
    { from: 14.90, to: 16.30, warm: 13.40 },   /* lake-1630 */
    { from: 17.80, to: 19.55, warm: 14.00 },   /* lake-1945, SZCZYT */
    { from: 19.76, to: 20.34, warm: 18.40 },   /* lake-2100 */
    { from: 21.80, to: 22.90, warm: 20.60 }    /* lake-2300 */
  ];

  var plates = [];
  var mounted = false;

  function clamp01(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }

  function smoothstep(a, b, x) {
    if (b <= a) return x < a ? 0 : 1;
    var t = clamp01((x - a) / (b - a));
    return t * t * (3 - 2 * t);
  }

  /* Podmiana adresow w <picture>: najpierw kazdy <source>, dopiero potem <img>.
     Odwrotna kolejnosc kaze przegladarce wybrac zrodlo, zanim warianty
     pionowe w ogole istnieja, i telefon dostaje kadr poziomy. */
  function promote(p) {
    if (p.loaded) return;
    p.loaded = true;
    var i;
    for (i = 0; i < p.sources.length; i++) {
      var s = p.sources[i];
      var ss = s.getAttribute('data-srcset');
      if (ss) { s.srcset = ss; s.removeAttribute('data-srcset'); }
    }
    var src = p.img.getAttribute('data-src');
    if (src) { p.img.src = src; p.img.removeAttribute('data-src'); }
  }

  function apply(hour) {
    var i, n = plates.length;
    var op = new Array(n);

    op[0] = 1;
    for (i = 1; i < n; i++) {
      op[i] = smoothstep(PLATES[i].from, PLATES[i].to, hour);
    }

    /* Najwyzsza warstwa o pelnym kryciu zaslania wszystko pod soba, wiec te
       ponizej moga zejsc z kompozytora. Przy pieciu kadrach 2560 px to roznica
       rzedu 50 MB pamieci tekstur. */
    var base = 0;
    for (i = n - 1; i >= 0; i--) {
      if (op[i] >= 1) { base = i; break; }
    }

    for (i = 0; i < n; i++) {
      var p = plates[i];
      var widoczna = i >= base && op[i] > 0.001;

      if (widoczna) {
        promote(p);
        var val = op[i] >= 0.999 ? '1' : op[i].toFixed(4);
        if (p.op !== val) { p.el.style.opacity = val; p.op = val; }
        if (p.hid !== false) { p.el.style.visibility = ''; p.hid = false; }
      } else if (p.hid !== true) {
        p.el.style.visibility = 'hidden';
        p.hid = true;
      }

      if (!p.loaded && hour >= PLATES[i].warm) promote(p);
    }
  }

  function mount() {
    if (mounted) return api;
    mounted = true;

    var nodes = document.querySelectorAll('.sky__plate');
    if (!nodes.length) return api;

    Array.prototype.forEach.call(nodes, function (el, i) {
      var img = el.querySelector('img');
      if (!img) return;
      plates.push({
        el: el,
        img: img,
        sources: Array.prototype.slice.call(el.querySelectorAll('source')),
        loaded: i === 0 || !img.getAttribute('data-src'),
        op: null,
        hid: null
      });
    });
    if (!plates.length) return api;

    /* Gdyby PLATES i DOM sie rozjechaly, lepiej zatrzymac sie na tym, co jest,
       niz czytac poza tablice. */
    while (plates.length > PLATES.length) plates.pop();

    if (global.Sky && typeof global.Sky.subscribe === 'function') {
      global.Sky.subscribe(function (state) { apply(state.hour); });
    } else {
      apply(13.15);
    }

    return api;
  }

  var api = { mount: mount, plates: PLATES };
  global.PhotoWorld = api;
})(window);
