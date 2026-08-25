# PHOTO-WORLD - fotorealistyczne plansze nieba-zegara

Manifest dla agenta, który wpina warstwy fotograficzne pod stronę.
Wygenerowane 2026-08-24 przez seedream (kie.ai) jako jedna spójna sesja
zdjęciowa: jeden plener, jedno stanowisko kamery, pięć pór dnia.

Ten plik nie zmienia niczego w `index.html`, `assets/theme.css`, `assets/sky.js`,
`sections/*` ani `engine/*`. Opisuje tylko materiał, który leży w
`assets/photo/`, i mówi, jak go użyć.

---

## 1. Czym jest ten materiał

Dziesięć plansz: pięć poziomych 16:9 (desktop) i pięć pionowych 9:16 (telefon).
Wszystkie pokazują **ten sam kadr** mazurskiego jeziora z tego samego miejsca,
o pięciu różnych godzinach. Kadr jest identyczny, bo plansza zachodu została
wygenerowana pierwsza jako kotwica, a wszystkie pozostałe powstały z niej przez
`--ref` (seedream image-to-image). Pomiar potwierdza spójność: linia horyzontu
wypada w każdej planszy poziomej dokładnie na 60 procent wysokości kadru.

Stałe elementy świata, te same wszędzie:

- kępa wysokich trzcin przy lewej dolnej krawędzi, przerzedzająca się w prawo,
- niska, nieprzerwana linia drzew na przeciwległym brzegu,
- mały zalesiony cypel wchodzący w wodę tuż na prawo od środka,
- spokojna, lustrzana tafla wody bez fal,
- czyste, nierozbite niebo nad linią drzew.

Zero ludzi, zero łodzi, zero budynków, zero pomostów, zero tekstu i znaków
wodnych. To było wpisane w preamble i zweryfikowane okiem na każdej planszy.

---

## 2. Style preamble (dosłowny)

Ten sam tekst stał na początku **każdego** promptu, bez parafrazy. Jeśli
kiedykolwiek trzeba dogenerować kolejną porę dnia, wklej go bez zmian, dodaj
linię kadru (poziomy albo pionowy) i opis sceny, i podaj
`--ref out/lake-c.png` (dla poziomu) albo `--ref out/lake-cp.png` (dla pionu).

> Cinematic landscape photograph of a large Masurian lake in northern Poland,
> shot on a 50mm prime lens at f/5.6 from a tripod, long exposure stillness,
> medium format sharpness with fine natural film grain. Always the exact same
> fixed camera position and the exact same framing: the horizon line sits low in
> the frame; the far shore is a low unbroken band of dark trees running the full
> width of the picture; the water in front of it is a calm glassy mirror with no
> ripples; a loose stand of tall reeds and sedge grass rises along the lower left
> edge of the frame and thins out toward the right; one small low wooded point
> juts into the water slightly right of centre on the far shore. The sky above
> the treeline is open, clean and unbusy, kept simple and free of heavy cloud so
> that it reads as one calm graded field of colour. Soft cinematic light, gentle
> natural contrast, honest colour, subtle grain. Photographic realism. No people,
> no human figures, no boats, no kayaks, no buildings, no houses, no piers, no
> docks, no jetties, no poles, no text, no letters, no numbers, no watermark, no
> logo, no signature, no frame or border. NOT a 3D render, NOT clay, NOT an
> illustration, NOT a painting, NOT CGI, no plastic sheen, no HDR
> over-processing, no oversaturated tone mapping, no lens flare artefacts, no
> vignette.

Linia kadru poziomego:

> Landscape framing, 16 by 9: the horizon line sits about 64 percent of the way
> down the frame, so the whole upper half of the picture is nothing but open sky.

Linia kadru pionowego:

> Vertical framing, 9 by 16: the same shoreline seen from the same spot, but the
> horizon line sits low, about 72 percent of the way down the frame, so the open
> sky fills the entire upper two thirds of the picture.

Skrypt generujący (z pełnymi opisami pięciu scen) leży poza repo, w katalogu
roboczym sesji. Preamble powyżej jest jedynym, co trzeba odtworzyć.

---

## 3. Pliki i przypisane godziny

Wszystko w `assets/photo/`. JPEG, jakość odpowiadająca ok. 82, bez profilu ICC.

### Poziome, 2560 x 1422 (desktop)

| Plik | Godzina nieba-zegara | Pora | Rozmiar |
|---|---|---|---|
| `lake-1330.jpg` | `--sky-hour` 13.5 | wczesne popołudnie, czysty błękit | 249 KB |
| `lake-1630.jpg` | `--sky-hour` 16.5 | późne popołudnie, złocące się światło | 229 KB |
| `lake-1945.jpg` | `--sky-hour` 19.75 | **zachód, SZCZYT** | 198 KB |
| `lake-2100.jpg` | `--sky-hour` 21.0 | zmierzch, fiolet i granat | 176 KB |
| `lake-2300.jpg` | `--sky-hour` 23.0 | noc, rozgwieżdżone niebo | 177 KB |

### Pionowe, 1080 x 1944 (telefon)

| Plik | Godzina nieba-zegara | Rozmiar |
|---|---|---|
| `lake-1330-p.jpg` | 13.5 | 156 KB |
| `lake-1630-p.jpg` | 16.5 | 142 KB |
| `lake-1945-p.jpg` | 19.75 | 131 KB |
| `lake-2100-p.jpg` | 21.0 | 101 KB |
| `lake-2300-p.jpg` | 23.0 | 102 KB |

Najcięższa plansza to 249 KB, cel poniżej 350 KB spełniony z zapasem.
Cały komplet dla jednego urządzenia to ok. 1.0 MB (desktop) albo 0.6 MB (telefon).

Pionów jest pięć, a nie trzy, bo komplet pięciu kotwic pozwala telefonowi jechać
tym samym łańcuchem crossfade co desktop. Gdyby zostały tylko trzy, przejście
16:30 i 21:00 musiałoby być interpolowane z sąsiadów i mieszałoby błękit
z pomarańczem w brudny szary.

---

## 4. Kotwice crossfade

Plansze są kotwicami, nie klatkami. Między kotwicami przenikaj `opacity`
(nigdy `filter`, nigdy `background-blend-mode`). Poniżej wiążący łańcuch
w godzinach nieba-zegara.

| Plansza | Trzyma sama (100 procent) | Przenika do następnej |
|---|---|---|
| `lake-1330` | 13.00 do 14.60 | 14.60 -> 16.20 |
| `lake-1630` | 16.20 do 17.80 | 17.80 -> 19.55 |
| `lake-1945` | 19.55 do 19.80 | 19.80 -> 20.35 |
| `lake-2100` | 20.35 do 21.80 | 21.80 -> 22.90 |
| `lake-2300` | 22.90 do 26.00 | koniec |

W danej chwili aktywne są najwyżej dwie warstwy. Trzymaj w DOM wszystkie pięć,
ale ustaw `opacity: 0` i `content-visibility: auto` na nieaktywnych.

### Dlaczego te, a nie inne liczby

Łańcuch został dopasowany do przydziału godzin z DESIGN-SPEC sekcja 2, nie
rozłożony równomiernie:

- **Hero i miejsce (13.15 do 13.95)** stoją na czystej planszy 13:30. Pierwszy
  ekran nie przenika, tylko jest.
- **Harmonogram (14.0 do 16.6)** dostaje przenikanie 14.60 -> 16.20 w środku.
  Popołudnie realnie ciepleje pod wpisami planu i kończy się na złotej planszy,
  zanim zacznie się akt zachodu.
- **Zachód (16.7 do 20.25, `p` 0 do 1)** jest zbudowany tak, że plansza zachodu
  wjeżdża przez środek aktu: przenikanie 17.80 -> 19.55 to `p` od ok. 0.20 do
  ok. 0.51. Plansza szczytowa jest w pełni obecna dokładnie wtedy, gdy scena
  robi się pusta (`p` 0.50 do 0.68) i gdy tarcza dotyka wody (`p` 0.55,
  godzina 19.75). Świat kończy przemianę w chwili, w której kopia schodzi
  z drogi. To jest cały sens tego aktu i łańcuch to respektuje.
- **Wygaszanie zachodu zaczyna się na `p` ok. 0.60**, czyli w środku pustego
  okna. Ciemnienie startuje niewidocznie, bez kopii na scenie, i przechodzi
  płynnie w akt nocy.
- **Noc (20.4 do 25.0)** zaczyna się na czystej planszy zmierzchu, a pełna noc
  gwiaździsta wchodzi w środku aktu (21.80 -> 22.90). Gwiazdy pojawiają się pod
  wpisami wieczoru, nie przed nimi.
- **Menu, informacje, potwierdzenie (25.05 do 26.0)** stoją na jednej,
  nieruchomej planszy nocnej. Strona kończy się, a nie gaśnie.

---

## 5. Szczyt

Szczytem jest **`lake-1945.jpg`** (i `lake-1945-p.jpg` na telefonie).

To jedyna plansza, w której słońce jest widoczne jako tarcza tuż nad wodą, tuż
na prawo od środka, z długą kolumną odbicia biegnącą po lustrze wprost do
kamery. Niebo idzie pasami: rozżarzone pomarańcze i złoto przy horyzoncie,
wyżej koral i róż, na samej górze przygaszony liliowy błękit.

Konsekwencje dla wdrożenia:

1. Ta plansza musi być **preloadowana wcześnie** (`<link rel="preload">` albo
   `fetchpriority="high"` na warstwie), najpóźniej w chwili wejścia w akt 3.
   Akt zachodu ma 3.2 vh i jest najdłuższy na stronie; plansza, która doklei
   się w połowie aktu, zabija szczyt.
2. Nic innego na stronie nie ma prawa z nią konkurować. Pozostałe cztery
   plansze są celowo spokojniejsze: 13:30 jest płaskie, 16:30 nie ma tarczy
   słońca, 21:00 i 23:00 są ciemne i gładkie.
3. Kolumna odbicia biegnie pionowo w dół od tarczy. Nie kadruj tak, żeby ją
   uciąć: przy `object-fit: cover` na bardzo szerokim oknie trzymaj
   `object-position: center 55%`.

---

## 6. Kompozycja: gdzie siada typografia

Pomiar luminancji górnych 40 procent kadru (tam, gdzie ma siadać typografia),
skala 0 do 255:

| Plansza | Luminancja górnego pasa | Rozrzut | Co to znaczy dla tekstu |
|---|---|---|---|
| `lake-1330` | 149 | 138 do 172 | jasne, wymaga ciemnego inkaustu |
| `lake-1630` | 203 | 184 do 220 | **najjaśniejsza plansza na stronie**, tylko ciemny inkaust |
| `lake-1945` | 181 | 166 do 188 | jasne, ale bardzo równe, ciemny inkaust |
| `lake-2100` | 48 | 17 do 95 | ciemne, jasny inkaust |
| `lake-2300` | 16 | 1 do 35 | bardzo ciemne, jasny inkaust |

Rozrzut jest wszędzie wąski, bo preamble wymuszał niebo bez ciężkich chmur.
To znaczy, że welon (`.w-veil`) ma tu łatwe zadanie: nie musi ratować tekstu
przed plamiastym tłem, tylko domykać kontrast.

Uwagi punktowe:

- **`lake-1330` i `lake-1330-p`**: jedyny jaśniejszy punkt to poświata słońca
  w prawym górnym rogu. Hero jest wyśrodkowane, więc go nie dotyka. Gdyby
  cokolwiek miało być wyrównane do prawej w górnym pasie tej planszy, welon
  jest obowiązkowy.
- **`lake-1630`**: resztka ciepłego blasku przy prawej krawędzi na wysokości
  horyzontu. Górna połowa jest gładka i pozbawiona plam.
- **`lake-1945`**: górna trzecia część kadru to sam gradient róż i liliowy, bez
  detalu chmur. Najlepsze miejsce na typografię w całej serii, o ile inkaust
  jest ciemny.
- **`lake-2100`**: jedna jasna gwiazda w lewej górnej ćwiartce, dwie w wersji
  poziomej. Nie kolidują z tekstem, są punktowe.
- **`lake-2300`**: przy horyzoncie, w okolicy środka, siedzi jasna łuna
  (dosvit albo łuna miasta za lasem). Wypada na ok. 58 do 62 procent wysokości
  kadru, czyli **poniżej** pasa typografii. Nie kładź tam kopii bez welonu.
  Górne 40 procent jest czyściutkie, luminancja 16.

### Czy pion różni się kadrem

Nie różni się treścią, różni się tylko wycinkiem. To ten sam brzeg z tego samego
miejsca, ale ciaśniej w poziomie i wyżej w pionie. Horyzont wypada na 55 do 60
procent wysokości (wobec równych 60 procent w poziomie), więc pionowa plansza ma
proporcjonalnie **więcej** czystego nieba nad linią drzew. Trzciny są w tym samym
lewym dolnym narożniku, cypel w tym samym miejscu na prawo od środka.

Wniosek: nie da się użyć planszy poziomej na telefonie przez `object-fit: cover`
i nie stracić trzcin oraz cypla. Podmieniaj plik przez `<picture>` albo
`image-set()`, progiem `(max-width: 860px) and (orientation: portrait)`.

---

## 7. Pułapka kontrastu przy przewrocie inkaustu

To jest najważniejsza uwaga techniczna w tym pliku.

DESIGN-SPEC ustawia `--sky-flip` (przewrót inkaustu z sepii na kość) na godziny
**19.40 do 19.52**. Plansza `lake-1945` ma w górnym pasie luminancję **181**,
czyli jest jasna. Po przewrocie inkaust jest jasny. Jasny tekst na tle 181 nie
utrzyma 4.5:1 w żadnym wariancie.

Okno bez kopii w akcie 4 (`p` 0.50 do 0.68) przypada na godziny **19.47 do
19.89**, więc pokrywa sam moment przewrotu i tam problemu nie ma. Problem jest
**po** oknie: od godziny 19.89 kopia wraca (wpis "Zdjęcia zachodzącego słońca"),
inkaust jest już jasny, a grunt jest wciąż jasną planszą zachodu.

Dwa sposoby, do wyboru przez architekta buildu:

1. **Zostawić `--sky-flip` jak jest i oprzeć się na welonie.** Łańcuch z sekcji 4
   startuje wygaszanie zachodu na 19.80, więc na 19.89 grunt jest już
   przemieszany w ok. 16 procentach ze zmierzchem, a na 20.25 (koniec aktu) w
   ok. 82 procentach. Kopia w paśmie 19.89 do 20.25 **musi** siedzieć na
   `.w-veil` z podbitą gęstością. To i tak jest wymóg DESIGN-SPEC dla aktów 1 do
   4, więc nic nowego nie trzeba wymyślać, trzeba tylko nie zapomnieć.
2. **Przesunąć `--sky-flip` na godziny 19.85 do 20.20.** To jest to, czego
   fotograficzny grunt chce naprawdę: inkaust przewraca się razem z przenikaniem
   do planszy zmierzchu, a nie 40 minut wcześniej. Wtedy welon wraca do roli
   domykacza, a nie ratownika. Koszt: przewrót przestaje wypadać dokładnie w
   chwili, gdy tarcza dotyka wody (19.75), a to jest świadomy zamysł z
   DESIGN-SPEC sekcja 1.

Rekomendacja: **wariant 1**, bo nie rusza signature move. Ale zmierz kontrast na
renderze w godzinach 19.9, 20.0 i 20.2, zanim uznasz temat za zamknięty.

Dodatkowo: przenikanie 17.80 -> 19.55 przechodzi przez chwilę, w której na
scenie mieszają się plansza złota (luminancja 203) i zachód (181). To najjaśniejszy
moment całej strony. Kopia aktu 4 w oknach `p` 0.06 do 0.48 leci na ciemnym
inkauście, więc jest bezpiecznie, ale welon i tam jest obowiązkowy.

---

## 8. Pierwszy plan i parallaksa: decyzja

**Nie generowałem osobnej warstwy trzcin z alfą. Parallaksa ma być czysto
kompozycyjna: jedna warstwa gruntu, delikatnie przesuwana w całości.**

Uzasadnienie, cztery powody:

1. **Trzciny nie dają się wyciąć czysto.** To kilkaset cienkich, pierzastych
   źdźbeł, część w rozmyciu. Wycięcie ich z jednolitego tła bez modelu matingu
   (nie ma go w tym środowisku) daje obwódkę i halo na każdym źdźble. Wynik
   byłby tandetny, a tandeta na pierwszym planie jest widoczna od razu, bo oko
   patrzy właśnie tam.
2. **Jeden wycinek nie obsłuży pięciu pór dnia.** Trzciny są zielone o 13:30,
   obrysowane złotem o 16:30, w półkontrze o 19:45 i całkiem czarne o 21:00
   i 23:00. Podłożenie zielonych trzcin pod planszę nocną czyta się jako błąd
   natychmiast. Poprawnie trzeba by pięciu wycinków, czyli pięciu kolejnych
   generacji i pięciu niepewnych keyów.
3. **Trzciny już są w kadrze, i to w tym samym miejscu na każdej planszy.**
   Kamera stała, `--ref` trzymał kompozycję, kępa siedzi w lewym dolnym rogu
   wszędzie. Skoro leży przy dolnej krawędzi, wystarczy przesunąć całą planszę
   w pionie, żeby odczytało się to jako ruch pierwszego planu. Głębia za darmo,
   bez ani jednej warstwy więcej.
4. **DESIGN-SPEC zakazuje `data-sc-drift` i ostrzega przed ruchem
   dekoracyjnym, który robi robotę za typografię.** Osobna, ruchoma warstwa
   trzcin byłaby drugim ruchomym elementem konkurującym ze szczytem. Szczyt ma
   być jeden.

### Co zamiast tego

Jedna warstwa gruntu, sterowana wyłącznie `transform` i `opacity`:

- `scale(1.06)` na starcie, żeby był zapas na przesuw bez odsłonięcia krawędzi,
- `translateY` napędzane `--sky-t`, o amplitudzie **maksymalnie 2 do 3 procent
  wysokości okna** na całej długości strony. Więcej i horyzont zacznie
  wędrować, co przy nieruchomej kamerze czyta się jako błąd, a nie jako głębia,
- opcjonalnie bardzo mały kontrruch od `--sky-px` i `--sky-py` (rzędu 0.5
  procenta), zgodnie z tym, co `sky.js` już wystawia. Zero przy braku fine
  pointera i przy `prefers-reduced-motion`,
- przy `prefers-reduced-motion` zostaw same crossfade'y, zdejmij przesuw.

---

## 9. Uwagi wdrożeniowe

- **`object-fit: cover`, `object-position: center 55%`.** Horyzont siedzi na 60
  procentach, więc lekkie podciągnięcie w górę trzyma go w tym samym miejscu na
  różnych proporcjach okna.
- **Ładowanie.** `lake-1330` i jego pion: eager, w krytycznej ścieżce.
  `lake-1945`: preload najpóźniej na wejściu w akt 3. Reszta: lazy, wyzwalane
  z wyprzedzeniem ok. jednej godziny nieba-zegara przed swoją kotwicą.
- **Przenikanie tylko przez `opacity`.** `filter` i `background-blend-mode`
  zabijają wydajność na całoekranowej warstwie i łamią zasadę 8 z DESIGN-SPEC.
- **Zdjęcia nie zastępują `sky.js`.** Role kolorów (`--sc-ink`, `--w-veil`
  i reszta) nadal mają iść ze `sky.js`, bo to one przewracają inkaust. Warstwa
  fotograficzna jest gruntem pod nimi, nie ich źródłem.
- **`alt`.** Plansze są dekoracyjne, grunt świata, nie treść. `alt=""`
  i `aria-hidden="true"` na warstwie. Nie opisuj w `alt` godziny ani nastroju:
  to dubluje treść, którą niesie typografia.
- **Zero tekstu w obrazach** jest sprawdzone okiem na każdej z dziesięciu
  plansz. Zero ludzi też: para młoda to prawdziwe osoby i nie została i nie ma
  zostać wygenerowana.

---

## 10. Koszt i materiał źródłowy

- Wygenerowanych plansz: **11**. Zaakceptowanych: **10**. Odrzuconych: **1**.
- Odrzucona: pierwsze podejście do 16:30 (`out/lake-b.png`). Powód: model
  wstawił wyraźną tarczę słońca przy prawej krawędzi tuż nad horyzontem.
  Podczas przenikania do planszy zachodu, gdzie tarcza jest na prawo od środka,
  widać byłoby przez chwilę dwa słońca. Przegenerowane z zapisem, że tarczy
  i przepalenia ma nie być w kadrze wcale (`out/lake-b-r2.png`, przyjęte).
- Pozostałe dziewięć plansz przeszło za pierwszym razem. Zasługa jednego
  preamble i kotwicy `--ref`.
- **Saldo kie.ai przed: 1080. Po: 926. Koszt: 154 kredyty** za 11 generacji,
  czyli ok. 14 kredytów na planszę (stawka katalogowa seedream to 28, faktyczne
  obciążenie wyszło ok. 50 procent, zgodnie z tym, co skill scrollcraft notuje
  o rozjeździe stawki i księgowania).
- Surowe PNG (2736 x 1520 i 1520 x 2736, ok. 7 do 8 MB każdy) zostają
  w `out/`. Nie kasuj ich: są jedynym źródłem, gdyby trzeba było przekodować
  w innej jakości albo dogenerować kolejną porę dnia przez `--ref`.

### Mapowanie surowych plików na finalne

| Surowy | Finalny poziomy | Finalny pionowy |
|---|---|---|
| `out/lake-a.png`, `out/lake-ap.png` | `lake-1330.jpg` | `lake-1330-p.jpg` |
| `out/lake-b-r2.png`, `out/lake-bp.png` | `lake-1630.jpg` | `lake-1630-p.jpg` |
| `out/lake-c.png`, `out/lake-cp.png` | `lake-1945.jpg` | `lake-1945-p.jpg` |
| `out/lake-d.png`, `out/lake-dp.png` | `lake-2100.jpg` | `lake-2100-p.jpg` |
| `out/lake-e.png`, `out/lake-ep.png` | `lake-2300.jpg` | `lake-2300-p.jpg` |

`out/lake-b.png` to plansza odrzucona. `out/lake-c.png` i `out/lake-cp.png` to
kotwice `--ref` dla całej serii.

Polecenie kodowania (to samo dla każdej planszy, tylko szerokość się zmienia):

```bash
ffmpeg -y -i out/lake-c.png -vf "scale=2560:-2:flags=lanczos" \
  -q:v 4 -pix_fmt yuvj420p assets/photo/lake-1945.jpg      # poziom
ffmpeg -y -i out/lake-cp.png -vf "scale=1080:-2:flags=lanczos" \
  -q:v 4 -pix_fmt yuvj420p assets/photo/lake-1945-p.jpg    # pion
```

`-q:v 4` odpowiada mniej więcej jakości 82. Sprawdzone: `-q:v 3` podbija
najcięższą planszę do 375 KB, czyli ponad cel 350 KB, a wycinek nieba 1:1
w jakości `-q:v 4` nie pokazuje pasowania (bandingu) w gradiencie zachodu.
