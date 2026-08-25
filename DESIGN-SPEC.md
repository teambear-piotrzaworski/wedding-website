# DESIGN-SPEC - Zosia i Piotrek, 28.08.2026

Jedyne źródło prawdy dla budowniczych sekcji. Do pracy potrzebujesz wyłącznie:
`BRIEF.md`, `CONTENT.md`, ten plik oraz `references/devices.md` i
`references/taste.md` ze skilla scrollcraft. Nic więcej nie czytaj i niczego
poza swoim plikiem w `sections/` nie dotykaj.

Zdanie, które ma zostać w głowie gościa:

> To ta strona, gdzie przewijając plan wesela przesuwasz słońce po niebie, aż
> zajdzie ci pod palcem, a wesele trwa dalej pod gwiazdami.

---

## 1. Gramatyka strony: **typographic poster**

Type jest obrazem. Rytm robi kontrast skali, nie ruch. Świat robi jedno wspólne
niebo, które nie należy do żadnej sekcji.

**Aktualizacja po podmianie świata (PHOTO-WORLD.md).** Gruntem nie jest już
rysunek wektorowy, tylko pięć fotografii tego samego mazurskiego jeziora,
zrobionych z jednego stanowiska o pięciu porach dnia i przenikanych kryciem
według `--sky-hour`. Sekcja nadal nie ma prawa dołożyć ani jednego obrazu:
grunt należy wyłącznie do architekta buildu (`assets/photo-world.js`).
Zakaz "fotograficznego gruntu" z tabeli niżej dotyczył gruntu **sekcji**
i pozostaje w mocy; wspólny świat jest wyjątkiem, bo jest jeden na całą stronę.

**Czemu ta, a nie pozostałe siedem:**

| Gramatyka | Czemu odpadła |
|---|---|
| Filmic one-shot | Domyślny dryf skilla, wymaga wideo w scrubie i niesie ciężar dowodu. Nie mamy ani jednej klatki materiału. |
| Chaptered editorial | Wymaga twardego cięcia gruntu na każdym rozdziale. Nasz grunt to jedno ciągłe niebo, więc rozdziały rozbiłyby signature move. |
| Live surface | Nie ma produktu, który mógłby chodzić na stronie. |
| Continuous world | Wymaga trybu worldflight na klipach wideo i zakazuje sekcji. My mamy realną treść dokumentu (plan, menu, telefony), która musi być czytelna i linkowalna. |
| Gallery / catalog | Strona jest podróżą przez jeden dzień, nie kolekcją obiektów. Etykieta muzealna zabija czułość hero i zamknięcia. |
| Split stage | Nie ma dwóch stron sporu. Nie ma czego rozstrzygać. |
| Rhythmic cutlist | Zakazuje pinów i dwellu, a brief prosi o spokój i jeden długi szczyt. |

**Zakazy gramatyki (twarde, build je sprawdza):** `data-sc-scrub`,
`data-sc-sequence`, `data-sc-pan` (szyna kart), `data-sc-tilt`, parallax na
tekście, karty jako struktura strony, scrim na całą klatkę, własny grunt sekcji
(w tym fotograficzny), dekoracyjny ruch, który robi robotę za typografię.

Dodatkowo w tym buildzie zakazane: `data-sc-drift` (gruntem jest niebo, nie
dryf tła), `data-sc-dwell` (bez klipów tylko rozjeżdża okna cue),
`data-sc-magnet` (zamknięcie to podkreślony link, nie wyspa przycisku).

**Podniesiony sufit typografii.** taste.md kapuje display na ~6rem poza
momentem hero. Ta gramatyka jest jednym ciągłym momentem hero, więc sufit
zdjęty, ale w zamian tracking, miara i korekta optyczna są ostrzejsze.
Cormorant Garamond w dużym stopniu chce trackingu koło zera, nie ujemnego
trackingu grotesku.

### Wiersz do rejestru fingerprintów

Rejestr `/Users/piotrzaworski/projects/scrollcraft/FINGERPRINTS.md` jest pusty,
bramka przechodzi automatycznie. Po wysyłce dopisać:

| Wymiar | Wartość |
|---|---|
| Grammar | Typographic poster (jedno stałe niebo jako grunt, zero mediów) |
| Nav treatment | Dwa osobne byty w prawym górnym rogu: żywa godzina dnia wesela jako pasywna ozdoba (welon, nie karta, `pointer-events: none`) i obok niej jedyna kontrolka chrome - przycisk "Plan dnia" (`details` z obrysem, trzema kreskami i 44 px celu dotykowego) otwierający panel z planem i skrótami. Do tego szyna postępu przy prawej krawędzi od 1040 px. Bez paska marki, bez CTA w chrome |
| Hero device | Pinowany plakat: imiona w skali plakatowej, cue w formie greet, osiadanie sterowane `--sc-p`, żywe odliczanie |
| Act-sequence shape | 8 aktów, pin > flow > reveal > pin(szczyt 3.2) > kinetic > flow > reveal > pin, razem ok. 12.5 do 13.4 vh, 0 scrubów |
| Close pattern | Odwrócenie plakatu: najmniejszy typ na stronie, karta papieru z telefonami, CTA jako podkreślone linki `tel:`, cue jednowartościowe (trzyma) |
| Signature move | Niebo-zegar: scroll to godzina dnia wesela 13:00 do 02:00, jedno stałe niebo nad całą stroną zachodzi pod palcem, a inkaust strony przewraca się z dziennego na nocny dokładnie w chwili, gdy tarcza dotyka wody |

---

## 2. Signature move: niebo-zegar

Jedna stała warstwa (`.sky` w `index.html`, sterowana przez `assets/sky.js`)
leży pod całą stroną: gradient nieba, tarcza słońca, tafla jeziora z odbiciem,
dalszy brzeg, trzciny, gwiazdy po zmroku. Pozycja scrolla mapuje się na godzinę
dnia wesela. Ta sama godzina przestawia inkaust strony.

**Nikt poza architektem buildu nie rusza nieba.** Sekcja nie rysuje własnego
tła, nie ustawia `background` na swoim rootcie i nie dokłada własnych warstw
krajobrazu.

### Zmienne dostępne na `:root`

| Zmienna | Zakres | Znaczenie |
|---|---|---|
| `--sky-t` | 0..1 | postęp całej strony (wygładzony) |
| `--sky-hour` | 13..26 | godzina dnia wesela, 26 = 02:00 |
| `--sky-alt` | 1..-0.5 | wysokość słońca, 0 = linia horyzontu |
| `--sky-glow` | 0..1 | łuna zachodu, szczyt ok. 19:50 |
| `--sky-night` | 0..1 | noc, steruje gwiazdami |
| `--sky-flip` | 0..1 | przewrót inkaustu, godziny 19:40 do 19:52 |
| `--sky-px`, `--sky-py` | -1..1 | wskaźnik myszy, 0 bez fine pointer i przy reduced motion |
| `--sky-top/-mid/-hor/-water/-deep/-shape` | kolor | kolory świata w tej chwili |

`sky.js` nadpisuje też role kolorów: `--sc-ink`, `--sc-ink-soft`,
`--sc-accent`, `--sc-accent-ink`, `--sc-surface`, `--w-veil`, `--w-veil-soft`.
Dzięki temu tekst i welon pod tekstem przewracają się razem ze światem.
**Nie definiuj tych ról u siebie.**

### API JS

```js
Sky.state                       // {t, hour, alt, glow, night, flip}
Sky.subscribe(fn) -> unsubscribe // fn(state) przy każdej zmianie godziny
Sky.hour()                      // liczba, np. 19.42
Sky.measure()                   // przemierz kotwice po zmianie wysokości treści
```

### Jak sekcja deklaruje swoją godzinę

Atrybut siedzi na root elemencie sekcji (jest już w atrapie w `index.html`,
przepisz go 1:1):

```html
<section data-sky-hours="14.0 16.6">                    <!-- skrót: f=0 i f=1 -->
<section data-sky-stops="0:16.7 0.55:19.75 1:20.25">    <!-- pełna kontrola -->
```

`f` to własny zasięg scrolla sekcji: dla aktu pinowanego równa się jego
`--sc-p`; dla sekcji flow `f=0` to moment, gdy górna krawędź sekcji dotyka góry
okna, `f=1` gdy dolna. Godziny muszą rosnąć wzdłuż dokumentu.

### Przydział godzin (wiążący)

| # | Sekcja | id | Atrybut godzin | Co się dzieje na niebie |
|---|---|---|---|---|
| 1 | hero | `hero` | `data-sky-hours="13.15 13.55"` | wczesne popołudnie, plansza 13:30 |
| 2 | miejsce | `miejsce` | `data-sky-hours="13.6 13.9"` | świat prawie stoi, cisza przed ceremonią |
| 3 | menu | `menu` | `data-sky-hours="13.95 14.45"` | wczesne popołudnie, karta jako jasny papier na dziennym niebie |
| 4 | harmonogram, popołudnie | `harmonogram` | `data-sky-stops="0:14.6 1:16.6"` | słońce schodzi, plansza 13:30 przenika w 16:30 |
| 5 | zachód (SZCZYT) | `zachod` | `data-sky-stops="0:16.7 0.55:19.75 1:20.25"` | tarcza dotyka wody przy `p=0.55`, przewrót inkaustu godziny 19.58 do 19.74 (`p` 0.52 do 0.55) |
| 6 | wieczór | `noc` | `data-sky-stops="0:20.4 1:25.0"` | zmierzch przechodzi w noc, wychodzą gwiazdy |
| 7 | informacje | `informacje` | `data-sky-hours="25.1 25.6"` | głęboka noc |
| 8 | potwierdzenie | `potwierdzenie` | `data-sky-hours="25.7 26.0"` | 02:00, noc nie gaśnie |

Kolejność sekcji i rosnące godziny sprawdza bramka `build.mjs`. Karta jedzenia
stoi zaraz po miejscu: gość najpierw wie, gdzie jest i co będzie jadł, a dopiero
potem plan dnia prowadzi go przez wesele aż do rana.

---

## 3. Krzywa uczuć, akty, spany

| # | Akt | Uczucie | Co je wywołuje | Długość |
|---|---|---|---|---|
| 1 | hero | czułość | imiona w skali plakatu na niebie godziny złotej, odliczanie żyje | 1.7 vh (pin, sztywne) |
| 2 | miejsce | spokój | poziomy horyzont, jedno zdanie, że nie trzeba się o nic martwić | do 1.2 vh |
| 3 | popołudnie | radość | wpisy wchodzą rytmicznie, słońce wyraźnie schodzi | 1.4 do 1.6 vh |
| 4 | **zachód** | **zachwyt (SZCZYT)** | całe niebo strony przechodzi zachód, tarcza dotyka wody, inkaust przewraca się z sepii na kość | **3.2 vh (pin, sztywne)** |
| 5 | wieczór | tajemnica, intymność | gwiazdy, wpisy wchodzą po jednym, bez wyjaśnień | 1.3 do 1.6 vh |
| 6 | menu | apetyt, konkret | karta podana jak z dobrej restauracji | 1.4 do 1.8 vh |
| 7 | informacje | zaopiekowanie | wszystko przewidziane, sucho i po ludzku | 1.2 do 1.5 vh |
| 8 | potwierdzenie | serdeczność | najmniejszy typ na stronie, dwa telefony, uścisk | 1.15 vh (pin, sztywne) |

**Cel łącznej długości: 12.5 do 13.4 vh. Twardy sufit: 13.5 vh.**
Pomiar swojej sekcji w konsoli:

```js
document.getElementById('miejsce').offsetHeight / innerHeight
```

**Szczyt.** Akt 4 ma największy span na stronie z widocznym zapasem (3.2 wobec
1.7 następnego w kolejności). Nic innego nie ma prawa z nim konkurować:
w aktach 5 do 8 żadnych dużych efektów, żadnej drugiej kulminacji.

**Cisza autorska.** Dwa miejsca, oba zamierzone, oba trzeba uszanować:
1. Wpis "Uroczysty obiad" w akcie 3 dostaje 1.6 raza więcej powietrza od
   sąsiadów i najspokojniejszy zestaw typograficzny w sekcji.
2. Akt 4 zaczyna się od sceny bez kopii (`p` 0 do 0.06) i ma pusty środek
   (`p` 0.50 do 0.68), w którym na scenie jest wyłącznie niebo.

---

## 4. Tabela score

Cztery rodziny urządzeń, żadna dwa razy pod rząd, zero scrubów (nie ma wideo),
zero `pan`. Pointer i CSS sterowane z `--sc-p` należą do warstwy strony, nie do
aktów.

| # | Beat | Device (rodzina) | Czemu ten |
|---|---|---|---|
| 1 | hero, "jesteśmy, oto data" | **pin** + osiadanie z `--sc-p` | plakat musi się zatrzymać i dać się przeczytać zanim cokolwiek ruszy; pin trzyma kadr, a `--sc-p` osadza imiona bez animowania czegokolwiek poza transformem |
| 2 | gdzie, "nie musisz się martwić" | **flow + in** | to jedyny akt, który ma czytać się jak dokument; wejście na IntersectionObserver, raz, bez zabawy |
| 3 | menu, apetyt | **flow + cue** | karta menu to lista faktów; grupy wchodzą kolejno i zostają. Nie `in`, bo akt 2 już go ma |
| 4 | popołudnie, plan rusza | **reveal** | wpis planu nie ma się pojawić, ma się stać; wycięcie `clip-path` czyta się jak zmiana stanu, a rytm wpisów robi z tego zegar |
| 5 | zachód, SZCZYT | **pin** (najdłuższy) | jedyne miejsce, gdzie kadr ma stać, a świat pod nim ma się zmienić; nakładające się okna cue plus wymuszona cisza w środku |
| 6 | wieczór, tajemnica | **kinetic** | typ składający się linia po linii to jedyny sposób, żeby noc weszła bez podnoszenia głosu; dokładnie jeden nagłówek kinetyczny w akcie |
| 7 | informacje, zaopiekowanie | **reveal** | sześć krótkich bloków, każdy odsłaniany osobno, żeby nie czytało się jak siatka kart |
| 8 | zamknięcie | **pin** (krótki, cue trzyma) | ostatni ekran musi umieć stanąć z treścią na sobie; jednowartościowe cue trzyma, strona kończy się, a nie gaśnie |

---

## 5. Tokeny, typografia, kolor

Wszystko jest już w `assets/theme.css`. **Nie definiuj własnych tokenów
kolorów ani rodzin krojów.**

- **Dwa kroje.** Display: `Cormorant Garamond` (`var(--sc-font-display)`),
  tekst: `Manrope` (`var(--sc-font-text)`). Trzeci to kostium.
- **Skala 4 px** `--sc-1` do `--sc-11`. Nad nagłówkiem więcej powietrza niż
  pod nim. Odstęp należy do granicy, nie do pary nagłówek plus treść.
- **Miara ciała tekstu** `--sc-measure` (58ch). Interlinia ciała 1.66,
  display 0.98 do 1.12.
- **Tracking rośnie odwrotnie niż w grotesku.** Cormorant w wielkim stopniu
  chce koło zera. Nie stosuj `-0.035em`.
- `text-wrap: balance` na nagłówkach, `pretty` na akapitach.
- **Kolor: sześć ról, jeden akcent.** Akcent ma dwa przystanki (dzienny i
  nocny), bo strona przechodzi z jasnego gruntu na ciemny. To jedyne
  odstępstwo, które taste.md dopuszcza, i już jest zrobione w `sky.js`.
- **Kontrast mierzony na renderze:** ciało tekstu min. 4.5:1, duży tekst i
  kontrolki min. 3:1. Każdy blok kopii w aktach 1 do 4 musi mieć pod sobą
  welon (`.w-veil`), bo dzienne niebo bywa jasne.
- Promień narożników prawie zerowy (papeteria), jedna skala na całą stronę.
- Cienie mają offset i rozmycie, tintowane ciepło. Zero halo bez offsetu.

### Wspólne słownictwo klas (z `theme.css`, gotowe do użycia)

| Klasa | Do czego |
|---|---|
| `.w-act`, `.w-act--tight` | root sekcji flow; `--tight` gdy sekcja stoi zaraz po akcie pinowanym |
| `.w-stage`, `--center`, `--lead`, `--trail` | wnętrze pinowanej sceny (`[data-sc-stage]`) |
| `.w-wrap` | szerokość i rynny, rezerwuje miejsce na szynę zegara po prawej |
| `.w-col`, `--lead`, `--trail`, `--center`, `.w-split` | kotwice kolumn w sekcjach flow |
| `.w-h1`, `.w-h2`, `.w-h3`, `.w-lede`, `.w-body`, `.w-label`, `.w-hour`, `.w-fig` | typografia |
| `.w-link` | link w prozie i w zamknięciu (podkreślenie, nigdy przycisk) |
| `.w-veil`, `.w-veil--wide`, `.w-veil--tight`, `.w-above` | zagęszczenie tła dokładnie pod tekstem |
| `.w-panel` | papier. Dozwolony **dokładnie dwa razy** na stronie: karta menu i karta potwierdzenia. Nigdzie indziej |
| `.w-list`, `.w-list--mirror`, `.w-item`, `.w-item--cisza`, `.w-item__in/-hour/-tresc/-co/-opis/-veil` | **wpis planu dnia**. Jeden wspólny byt dla aktów 4, 5 i 6 (popołudnie, zachód, wieczór): ten sam DOM, ta sama skala, ten sam rytm `--w-item-air`, to samo traktowanie welonu. Akt zachodu używa `--mirror` (ta sama siatka, godzina po drugiej stronie), bo jego kotwica to trail. Nie pisz własnego wariantu wpisu w sekcji |
| `.w-rule` | włos |
| `.w-sr` | tekst tylko dla czytników ekranu |

**Welon, nie karta.** Wzorzec:

```html
<div class="w-col w-col--lead" style="position: relative">
  <span class="w-veil" aria-hidden="true"></span>
  <div class="w-above"> ... tekst ... </div>
</div>
```

Welon jest rodzeństwem albo rodzicem tekstu. Nigdy `::before` na samym bloku
kopii (harness ukrywa blok kopii, żeby zmierzyć tło pod nim, i nie zobaczyłby
takiego scrimu).

---

## 6. Zasady cue, reveal i kinetic w tym buildzie

- `data-sc-cue="from [to [rampIn [rampOut]]]"` w postępie aktu (0..1). Bez
  wartości `to` cue wchodzi i **trzyma do końca aktu**.
- **Akt pinowany:** okna dwuwartościowe, nakładające się o ok. 15 procent aktu,
  ostatnie kończy się na 1. Wyjątek: akt 8 (ostatni na stronie) używa cue
  jednowartościowych, bo ostatni ekran ma stać z treścią.
- **Sekcja flow:** cue jednowartościowe (wejdź i trzymaj). Treść odjeżdża
  scrollem, więc dodatkowe wygaszanie czyta się jak znikająca strona.
- **Hero:** forma greet `data-sc-cue="0 0.82 0"`, bo pierwszy ekran musi mieć
  nagłówek od razu.
- **Grunt zawsze jest.** Niebo stoi pod każdą sceną, więc pusta scena nigdy nie
  jest pustym ekranem. To jedyny powód, dla którego akty pinowane mogą tu
  zaczynać się bez cue w formie greet.
- `data-sc-kinetic="lines"` działa **tylko na elemencie, który ma też
  `data-sc-cue`**. Znaki (`chars`) zakazane. Jeden nagłówek kinetyczny na akt.
- `data-sc-reveal` plus `data-sc-reveal-at="from to"`. Kierunki `up down left
  right iris`; `iris` co najwyżej raz na całą stronę.
- **`clip-path` tnie border box, nie litery.** Reveal na typie z ciasną
  interlinią obcina wydłużenia. Zakładaj `data-sc-reveal` na opakowanie, nie na
  sam nagłówek.
- `data-sc-in` plus `data-sc-stagger="60"` na rodzicu: dzieci wchodzą kolejno,
  raz, na wejściu. Nie łącz `data-sc-in` i `data-sc-cue` na tym samym elemencie.
- Okna reveal w sekcji flow liczy się z wysokości sekcji. Dla sekcji o
  wysokości `H` (w vh) element leżący na ułamku `q` jej wysokości:
  `p_start = q * H / (H + 1)`, okno o szerokości ok. 0.18. Gotowe tabele są
  w kontraktach paczek niżej. Po zbudowaniu sprawdź okiem i skoryguj.

---

## 7. Kontrakty paczek

Każda paczka pisze **dokładnie jeden plik** i nie dotyka żadnego innego.
`index.html`, `assets/`, `engine/` i `build.mjs` należą do architekta buildu.

Fragment jest wklejany w miejsce atrapy, więc:
- root elementy przepisz z atrapy 1:1 (id, `data-sc-*`, `data-sky-*`),
- własny `<style>`: dokładnie jeden blok, pierwsze dziecko pierwszej sekcji,
  **każdy selektor scopowany id sekcji** (np. `#miejsce .adres { ... }`),
- własny `<script>`: dokładnie jeden blok, na końcu fragmentu, opakowany w
  IIFE, bez globali, bez nasłuchu na `scroll` (od tego jest `Sky.subscribe`),
- zero `<link>`, zero zewnętrznych zasobów, zero obrazków.

### Paczka A - `sections/hero.html`

```html
<section id="hero" data-sc-act="pin" data-sc-span="1.7" data-sky-hours="13.15 13.55">
  <div data-sc-stage class="w-stage w-stage--center"> ... </div>
</section>
```

- **Device:** pin. Kopia w jednym bloku z `data-sc-cue="0 0.82 0"` (greet).
  Osiadanie napędzone `--sc-p` w CSS: skala i przesunięcie na **wewnętrznym**
  opakowaniu, nigdy na elemencie, który już ma cue (cue pisze transform).
  Bez kinetic (kinetic należy do aktu 5).
- **Kotwica tekstu:** wyśrodkowana. To jedyny wyśrodkowany duży akt.
- **Treść, dokładnie cztery elementy tekstowe:**
  1. `<h1 class="w-h1">Zosia i Piotrek</h1>` w skali plakatowej
     (`--w-t-poster`),
  2. data: `28 sierpnia 2026` (albo `28.08.2026`, wybierz jedną formę i trzymaj
     się jej w tym akcie),
  3. jedna linia: ślub o 14:00 nad jeziorem Święcajty, po ceremonii wesele w
     tym samym miejscu (skróć do maksimum 20 słów),
  4. odliczanie: dni, godziny, minuty, sekundy.
- **Odliczanie:** realne, liczone do `2026-08-28T14:00:00+02:00`, w `<time
  datetime="2026-08-28T14:00:00+02:00">`. Odmiana polska obowiązkowa:
  `1 dzień / 2 dni / 5 dni`, `1 godzina / 2 godziny / 5 godzin`,
  `1 minuta / 2 minuty / 5 minut`, `1 sekunda / 2 sekundy / 5 sekund`
  (forma "y" dla reszty 2 do 4 poza 12 do 14, poza tym forma dopełniacza).
  Liczby w `font-variant-numeric: tabular-nums`, żeby nie skakały. Po dacie
  ślubu odliczanie ma pokazać coś sensownego zamiast liczb ujemnych.
  `setInterval` co 1000 ms, zatrzymywany przy `document.hidden`.
- **Welon** pod całą kopią (`.w-veil--wide`).
- **Zakazy:** żadnego piątego elementu tekstowego, żadnego "przewiń", żadnej
  strzałki, żadnej ikony myszki, żaden element nie wychodzi poza ekran.

### Paczka B - `sections/miejsce.html`

```html
<section id="miejsce" class="w-act w-act--tight" data-sc-act="flow" data-sky-hours="13.6 13.95">
```

- **Device:** flow + in (`data-sc-in`, `data-sc-stagger="60"` na kolumnie).
  Jedno `data-sc-reveal="right" data-sc-reveal-at="0.30 0.52"` na włosie
  horyzontu (`.w-rule`) jako urządzenie drugoplanowe.
- **Kotwica tekstu:** lead (lewa). Kolumna maksymalnie 46rem.
- **Treść (fakty z CONTENT.md, copy wolno przeredagować):** nad brzegiem
  jeziora Święcajty, ślub plenerowy ("zamówiliśmy już ładną pogodę ;)"),
  wesele w Tawernie Ognisty Ptak, wszystko w jednym miejscu, bez martwienia się
  o transport. Adres jako `<address>`: **Port Ognisty Ptak, Sztynorcka 6,
  Ogonki**. Link `Zobacz na mapie` (`.w-link`, `target="_blank"
  rel="noopener"`) do
  `https://www.google.com/maps/search/?api=1&query=Port+Ognisty+Ptak+Sztynorcka+6+Ogonki`.
- Wolno dodać jeden rysunek kreską w inline SVG (linia brzegu, znak miejsca),
  włos w `currentColor`, bez wypełnień, maks. 18 linii kodu. Nie jest wymagany.
- **Zakazy:** żadnej mapy w `<iframe>`, żadnego zdjęcia, żadnej karty, żadnego
  tła na sekcji, maks. 1.2 vh wysokości.

### Paczka C - `sections/harmonogram.html` (największa, trzy akty)

Trzy sekcje rodzeństwo w jednym pliku, w tej kolejności:

```html
<section id="harmonogram" class="w-act" data-sc-act="flow" data-sky-stops="0:14.0 1:16.6"> ... </section>
<section id="zachod" data-sc-act="pin" data-sc-span="3.2" data-sky-stops="0:16.7 0.55:19.75 1:20.25">
  <div data-sc-stage class="w-stage w-stage--trail"> ... </div>
</section>
<section id="noc" class="w-act w-act--tight" data-sc-act="flow" data-sky-stops="0:20.4 1:25.0"> ... </section>
```

**Akt 3, `#harmonogram` (14:00 do 16:30), device: reveal, kotwica: split.**
Godzina w lewej kolumnie (`.w-hour`), wpis w prawej. Nagłówek sekcji: `Plan
dnia` (`.w-h2`). Wpisy z CONTENT.md:

| q | Wpis | `data-sc-reveal-at` przy H = 1.5 |
|---|---|---|
| 0.03 | nagłówek `Plan dnia` | `0.02 0.18` |
| 0.18 | 14:00 do 14:15 Ceremonia zaślubin, na miejscu, bez przejazdów | `0.11 0.29` |
| 0.34 | 14:15 do 14:45 Życzenia od gości, przy 85 osobach ok. 30 minut | `0.20 0.38` |
| 0.50 | 14:45 do 15:00 Toast szampanem, zaproszenie gości do stołów | `0.30 0.48` |
| 0.66 | 15:00 do 16:00 Uroczysty obiad, dwuczęściowy ciepły posiłek (zupa i danie główne) | `0.40 0.58` |
| 0.86 | 16:30 do 17:00 Beza i tort | `0.52 0.70` |

Wpis obiadowy to **cisza autorska**: 1.6 raza więcej powietrza nad i pod nim,
najspokojniejszy zestaw, żadnego dodatkowego efektu.

**Akt 4, `#zachod` (17:00 do 20:00), device: pin, SZCZYT, kotwica: trail.**
To jedyny akt, w którym świat robi całą robotę. Kopia ma zejść mu z drogi.

| Okno `p` | Co jest na scenie |
|---|---|
| 0.00 do 0.06 | nic, samo niebo (cisza przed szczytem) |
| 0.06 do 0.30 | 17:00 do 19:00 Pierwszy taniec i otwarcie parkietu; idealny moment na zdjęcia z gośćmi |
| 0.26 do 0.48 | 19:00 Otwarcie bufetu gorącego, jecie kiedy chcecie |
| **0.50 do 0.68** | **nic. Żaden element kopii nie ma prawa być tu jaśniejszy niż opacity 0.15** |
| 0.66 do 0.90 | 19:30 do 20:00 Zdjęcia zachodzącego słońca |
| 0.86 do 1 | 19:30 do 22:00 Zabawa taneczna |

Powód pustego okna jest mechaniczny, nie estetyczny: w `p` od ok. 0.53 do 0.65
inkaust strony przewraca się z sepii na kość, a w połowie tego przejścia żaden
kolor tekstu nie utrzyma 4.5:1. Tekst musi być wtedy zgaszony. Dokładnie tam
tarcza słońca dotyka wody, więc pusta scena jest jednocześnie szczytem strony.

Akt 4 nie ma nagłówka sekcji. Bez kinetic. Wolno napędzić z `--sc-p` jeden
element bespoke (np. włos horyzontu, który się rozszerza), transform i opacity.

**Akt 5, `#noc` (20:00 do 02:00), device: kinetic, kotwica: lead.**
Dokładnie jeden nagłówek z `data-sc-kinetic="lines"` (plus jego `data-sc-cue`),
np. `Kiedy zapadnie zmrok`. Wpisy jako cue jednowartościowe, kolejno.

| Wpis | cue |
|---|---|
| nagłówek (kinetic) | `0.10` |
| 22:00 Niespodzianka | `0.30` |
| 22:30 do 23:30 Oczepiny | `0.44` |
| 24:00 Barszcz czerwony z krokietem, ostatni ciepły posiłek | `0.58` |
| 00:00 i dalej Dalsza zabawa, impreza z DJ-em aż do rana | `0.72` |

**SEKRET, absolutnie wiążący.** Wpis o 22:00 to wyłącznie słowo
`Niespodzianka`. Wolno dodać co najwyżej `wieczór ma jeszcze jedną kartę`.
Ani w treści, ani w komentarzu, ani w nazwie klasy, id, zmiennej czy pliku nie
może paść nic, co wskazuje, czym jest ta pozycja. Żadnej ikony, żadnego
wyróżnienia, żadnego innego efektu, żadnego dodatkowego powietrza: ten wpis ma
wyglądać dokładnie tak jak sąsiedzi. Jeśli masz wątpliwość, czy coś zdradza,
usuń to.

Budżet paczki C: akt 3 od 1.4 do 1.6 vh, akt 4 sztywne 3.2 vh, akt 5 od 1.3 do
1.6 vh.

### Paczka D - `sections/menu.html` oraz `sections/finale.html`

Karta jedzenia ma własny plik, bo stoi w innym miejscu dokumentu niż finał.

```html
<!-- sections/menu.html -->
<section id="menu" class="w-act" data-sc-act="flow" data-sky-hours="13.95 14.45"> ... </section>

<!-- sections/finale.html -->
<section id="informacje" class="w-act" data-sc-act="flow" data-sky-hours="25.1 25.6"> ... </section>
<section id="potwierdzenie" data-sc-act="pin" data-sc-span="1.15" data-sky-hours="25.7 26.0">
  <div data-sc-stage class="w-stage w-stage--center"> ... </div>
</section>
```

**Akt 3, `#menu`, device: flow + cue jednowartościowe, kotwica: wyśrodkowana karta.**
Nie `data-sc-in`: poprzedni akt (`#miejsce`) już go używa, a żadne urządzenie
nie może wystąpić dwa razy pod rząd. Grupy karty wchodzą kolejno i zostają.
Jedyne dozwolone użycie `.w-panel` numer jeden. Karta wyśrodkowana, tekst w
niej wyrównany do lewej, sekcje menu rozdzielone włosem, nie ramkami.
`data-sc-stagger="60"` na liście grup. Treść w całości z CONTENT.md, oficjalne
nazwy dań z pakietu Classic (nie skracamy ich ani nie przeredagowujemy): obiad
dwuczęściowy (rosół plus pieczona karkówka, dopisek o daniu dla najmłodszych),
zimne przekąski (4 pozycje), sałatki (2), kolacja bufetowa od 19:00 w bemarach
(3 pozycje plus warzywa grillowane i ziemniaki opiekane), bufet słodki i
fingerfood (sękacz, leśny mech, panna cotta), przypis o bezie i torcie o 16:30
oraz barszczu z krokietem o 24:00. Nazwy łamią się na dwie linie, więc karta
kupuje swój budżet vh powietrzem wokół siebie, nigdy skracaniem nazw. Na końcu karty dwie realne uwagi:
dwa warianty do zadeklarowania przy potwierdzeniu (standard albo vega) oraz
`z dań wykluczone są orzechy, nasiona i pestki`.

**Akt 7, `#informacje`, device: reveal, kotwica: split.**
Sześć krótkich bloków jako `<dl>` z włosami, nie jako siatka kart, nie trzy
równe kolumny. Kolejność i treść:

| q | Blok | `data-sc-reveal-at` przy H = 1.4 |
|---|---|---|
| 0.06 | nagłówek `Istotne informacje` | `0.02 0.18` |
| 0.20 | Parking: duży, bezpłatny, na miejscu | `0.12 0.30` |
| 0.34 | Transport: do miejsca noclegu w promieniu 20 km, kierowca po kontakcie telefonicznym | `0.20 0.38` |
| 0.48 | Dress code: paleta kolorów wesela, odcienie zachodu słońca | `0.28 0.46` |
| 0.62 | Prezenty: najważniejsza jest Wasza obecność; zamiast kwiatów kawa w ziarnach lub herbata; zamiast tradycyjnych prezentów wkład w wymarzony dom | `0.36 0.54` |
| 0.76 | Alergie pokarmowe: bez orzechów, nasion i pestek | `0.44 0.62` |
| 0.88 | Poprawiny: nie ma, więc na weselu nie oszczędzajcie energii :) | `0.51 0.69` |

Blok "Prezenty" jest tu najważniejszy i wolno mu dostać więcej powietrza oraz
dłuższą treść. Przy dress code pokazujemy 5 próbek koloru jako małe kółka
z tekstową nazwą w `.w-sr` przy każdej. **Próbki noszą faktyczną paletę wesela,
nie role nieba**: `#8a2be2` fiolet, `#ff8297` róż, `#ffae00` bursztyn,
`#ff7e2f` pomarańcz, `#c94143` ceglasta czerwień (kolejność wiążąca, źródło:
CONTENT.md). To jedyne miejsce na stronie z własnymi wartościami koloru -
role `--sky-*` przewracają się razem ze światem i o godzinie tej sekcji
pokazałyby noc zamiast barwy, którą gość ma dopasować w stroju. Obrys próbek:
włos z inkaustu godziny (`color-mix` z `--sc-ink`), żeby ciemny fiolet i
czerwień nie zgasły na planszy nocnej. Bez poświaty.

**Akt 8, `#potwierdzenie`, device: pin, zamknięcie, kotwica: wyśrodkowana.**
Odwrócenie plakatu: **najmniejszy typ na całej stronie**. Jedyne dozwolone
użycie `.w-panel` numer dwa. Wszystkie cue **jednowartościowe** (wchodzą i
trzymają), pierwsze przy `p` ok. 0.06. Treść:

- prośba o potwierdzenie obecności do **28.06.2026**, SMS-em albo telefonicznie,
- `Zosia +48 607 651 915` jako `<a class="w-link" href="tel:+48607651915">`,
- `Piotrek +48 537 341 796` jako `<a class="w-link" href="tel:+48537341796">`,
- przy potwierdzeniu prosimy o wybór menu: standard albo vega,
- `Do zobaczenia!`, `Ściskamy, Zosia i Piotrek`, `28.08.2026`.

Stopka (jeśli w ogóle) siedzi wewnątrz sceny, żeby po CTA nie został martwy
ogon. Bez `data-sc-magnet`, bez przycisku, bez `data-sc-spotlight`.
Jedna nazwa dla jednej intencji: telefon to telefon, nie raz "zadzwoń", raz
"kontakt".

Budżet paczki D: menu 1.4 do 1.8 vh, informacje 1.2 do 1.5 vh, potwierdzenie
sztywne 1.15 vh.

---

## 8. Twarde zasady (obowiązują wszystkich)

**Język i pisownia**
1. Cała widoczna treść po polsku, z pełnymi diakrytykami. Bez literówek.
2. **Zero długich myślników** (U+2013, U+2014) gdziekolwiek: w treści, w kodzie,
   w komentarzach. Tylko zwykły dywiz `-`. Build zatrzymuje się na tym.
3. Fakty tylko z CONTENT.md i BRIEF.md. Żadnych wymyślonych liczb, żadnych
   statystyk, żadnych obietnic, których nie ma w źródle.

**Sekret**
4. Wpis 22:00 to wyłącznie `Niespodzianka`. Nigdzie w repozytorium nie może
   paść słowo zdradzające, czym jest. Bez podpowiedzi wizualnych, bez
   wyróżnienia, bez ikony, bez innego timingu niż sąsiedzi.

**Hard rules skilla, skrót**
5. Bez cue "przewiń", strzałek, animowanych myszek.
6. Bez numeracji sekcji (`01 / 06`) i bez brwi nad każdym nagłówkiem.
7. Bez gradient text, neonów, poświat, cieni bez offsetu.
8. Tylko `transform` i `opacity` dla ruchu ciągłego, `clip-path` do wycięć.
   Nigdy `transition: all`, nigdy animacja `width`, `height`, `top`, `left`.
9. Prawdziwy semantyczny HTML: `section`, `h1` do `h3`, `dl`, `ol`, `address`,
   `time`, `a[href]`. Zero `div` udających nagłówek.
10. Scrim (welon) tylko pod tekstem, nigdy na całą klatkę.
11. Wariacja kotwic tekstu: 1 wyśrodkowana, 2 lead, 3 wyśrodkowana (karta),
    4 split, 5 trail, 6 lead, 7 split, 8 wyśrodkowana. Trzymaj swoją.
12. Żadne urządzenie dwa razy pod rząd (tabela score wyżej jest wiążąca).
13. Zero fałszywych zrzutów, dashboardów, terminali. Zero obrazów z tekstem.
14. `prefers-reduced-motion`: mniej i łagodniej, nigdy zero. Zostaw opacity,
    która niesie zrozumienie, zdejmij przesunięcia.
15. Każdy element interaktywny ma hover, focus-visible, active. Focus-visible
    musi być widoczny.

**Własność plików**
16. Twój plik w `sections/` i nic więcej. `index.html`, `assets/theme.css`,
    `assets/sky.js`, `engine/*`, `build.mjs` należą do architekta buildu.
    Jeśli czegoś brakuje w słowniku klas, zgłoś to, nie dopisuj do theme.css.

---

## 9. Jak zbudować i sprawdzić

```bash
cd /Users/piotrzaworski/projects/wedding-website
node build.mjs            # sklada dist/index.html i kopiuje engine/ + assets/
node build.mjs --serve     # to samo i podaje dist/ na http://127.0.0.1:4520
```

Build jest bramką. Zatrzyma się na długim myślniku, na zakazanym urządzeniu
(`scrub`, `pan`, `drift`, `dwell`, `tilt`, `magnet`), na gradient text, na
`transition: all` i na braku wymaganego id sekcji. Wypisze też liczbę aktów,
ich kolejność i sumę spanów aktów pinowanych.

Po zbudowaniu sprawdź u siebie:
1. wysokość sekcji w vh mieści się w budżecie,
2. na całej długości swojej sekcji tekst ma min. 4.5:1 kontrastu (najgorszy
   moment to jasny pas horyzontu i chwila przewrotu inkaustu),
3. nic nie miga, nic nie znika przy scrollu w górę,
4. działa klawiatura i `prefers-reduced-motion`,
5. na 390 px szerokości nagłówek nie zawija się na sześć linii i nic nie
   wychodzi poza ekran.

Harness wizualny skilla (`scripts/shoot.mjs`) działa w tym projekcie:
`playwright-core` jest już zainstalowany, Chrome jest w
`/Applications/Google Chrome.app`.
