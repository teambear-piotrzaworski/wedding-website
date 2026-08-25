#!/usr/bin/env node
/* ============================================================================
   build.mjs - sklada dist/index.html z index.html + sections/*.html

   node build.mjs           zbuduj dist/
   node build.mjs --serve   zbuduj i podaj dist/ na http://127.0.0.1:4520

   Kazdy budowniczy dotyka WYLACZNIE swojego pliku w sections/. index.html,
   assets/ i engine/ naleza do architekta buildu.

   Build jest tez bramka jakosci. Zatrzymuje sie na:
     - dlugim myslniku (em/en dash) gdziekolwiek
     - urzadzeniach zakazanych przez gramatyke strony (scrub, pan, drift, tilt)
     - data-sc-dwell (strona nie ma klipow, dwell tylko przekrzywia cue)
     - braku wymaganego id sekcji
   ========================================================================== */

import { readFile, writeFile, mkdir, rm, cp } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import http from 'node:http';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const SRC = path.join(ROOT, 'index.html');
const SECTIONS = path.join(ROOT, 'sections');
const DIST = path.join(ROOT, 'dist');
const PORT = 4520;

/* Kolejnosc jest WIAZACA, nie tylko obecnosc. Karta jedzenia stoi zaraz po
   miejscu, we wczesnym popoludniu; plan dnia prowadzi stad do nocy, a finał
   zostaje w nocy. Godziny nieba-zegara musza rosnac wzdluz dokumentu, wiec
   przestawienie sekcji bez przeliczenia godzin cofnelo by slonce. */
const REQUIRED_IDS = [
  'hero', 'miejsce', 'menu', 'harmonogram', 'zachod', 'noc',
  'informacje', 'potwierdzenie'
];

/* Zakazy gramatyki "typographic poster" + zakazy tej strony. */
const LONG_DASH = new RegExp('[' + String.fromCharCode(8211, 8212) + ']');

const BANNED = [
  [LONG_DASH, 'dlugi myslnik (U+2013 / U+2014). Uzywamy wylacznie "-"'],
  [/data-sc-drift/, 'data-sc-drift. Gruntem strony jest niebo, nie drift'],
  [/data-sc-scrub|data-sc-sequence/, 'scrub / sequence. Strona nie ma wideo'],
  [/data-sc-pan\b/, 'data-sc-pan. Szyna kart jest zakazana w tej gramatyce'],
  [/data-sc-tilt/, 'data-sc-tilt. Zakaz gramatyki'],
  [/data-sc-dwell/, 'data-sc-dwell. Bez klipow dwell tylko rozjezdza cue'],
  [/data-sc-magnet/, 'data-sc-magnet. Zamkniecie to podkreslony link, nie wyspa'],
  [/-webkit-background-clip:\s*text|background-clip:\s*text/, 'gradient text'],
  [/transition:\s*all/, 'transition: all']
];

const errors = [];
const warnings = [];

function lint(name, text) {
  const lines = text.split('\n');
  for (const [re, why] of BANNED) {
    lines.forEach((line, i) => {
      if (re.test(line)) errors.push(`${name}:${i + 1} ${why}\n    ${line.trim().slice(0, 120)}`);
    });
  }
}

async function main() {
  const serve = process.argv.includes('--serve');
  let html = await readFile(SRC, 'utf8');

  const marker = /<!--\s*@section:([a-z0-9-]+)\s*-->[\s\S]*?<!--\s*@endsection:\1\s*-->/g;
  const found = [];
  const missing = [];
  const styles = [];

  html = await replaceAsync(html, marker, async (whole, name) => {
    found.push(name);
    const file = path.join(SECTIONS, `${name}.html`);
    if (!existsSync(file)) {
      missing.push(name);
      return whole;
    }
    let frag = (await readFile(file, 'utf8')).trim();
    lint(`sections/${name}.html`, frag);

    /* Blok <style> paczki wedruje do <head>.
       Powod nie jest kosmetyczny. Harness weryfikacyjny (scripts/shoot.mjs)
       przed pomiarem kontrastu wstrzykuje do <head> regule chowajaca
       [data-sc-cue], a po pomiarze kasuje ja przez
       [...document.querySelectorAll('style')].pop(). Dopoki paczki trzymaja
       swoje <style> w <body>, ostatnim <style> w dokumencie jest style paczki,
       wiec regula chowajaca NIE jest kasowana i zostaje na cala reszte przebiegu:
       kazdy zrzut od drugiej klatki wzwyz zapisuje sie bez ani jednego cue.
       Arkusz stykowy staje sie wtedy bezuzyteczny wlasnie tam, gdzie jest
       najbardziej potrzebny. Kolejnosc kaskady zostaje ta sama: bloki sekcji
       ida do <head> PO linku do theme.css, a kazdy selektor i tak jest
       scopowany id sekcji. */
    frag = frag.replace(/[ \t]*<style>([\s\S]*?)<\/style>\n?/g, (m, css) => {
      styles.push(`<style data-section="${name}">${css}</style>`);
      return '';
    });

    return `<!-- @section:${name} -->\n${frag.trim()}\n<!-- @endsection:${name} -->`;
  });

  if (styles.length) {
    html = html.replace('</head>', `${styles.join('\n')}\n</head>`);
  }

  lint('index.html', html.replace(/<!--[\s\S]*?-->/g, ''));

  for (const id of REQUIRED_IDS) {
    if (!new RegExp(`id="${id}"`).test(html)) errors.push(`brak sekcji o id="${id}"`);
  }

  /* Kolejnosc sekcji i monotonicznosc godzin nieba. Slonce nie ma prawa sie
     cofnac: sky.js sortuje kotwice po y i przycina malejace godziny w milczeniu,
     wiec bez tej bramki przestawiona sekcja objawia sie dopiero na renderze
     jako zamarznieta godzina. */
  const order = [...html.matchAll(/<section id="([a-z]+)"/g)].map(m => m[1]);
  if (order.join('>') !== REQUIRED_IDS.join('>')) {
    errors.push(`kolejnosc sekcji: ${order.join(' > ')}\n    oczekiwana:      ${REQUIRED_IDS.join(' > ')}`);
  }

  const hours = [];
  for (const m of html.matchAll(/<section id="([a-z]+)"[^>]*?data-sky-(hours|stops)="([^"]+)"/g)) {
    const vals = m[3].trim().split(/\s+/)
      .map(tok => parseFloat(tok.includes(':') ? tok.split(':')[1] : tok))
      .filter(v => !isNaN(v));
    vals.forEach(v => hours.push([m[1], v]));
  }
  for (let i = 1; i < hours.length; i++) {
    if (hours[i][1] < hours[i - 1][1]) {
      errors.push(`godziny nieba cofaja sie: ${hours[i - 1][0]} ${hours[i - 1][1]} -> ${hours[i][0]} ${hours[i][1]}`);
    }
  }

  /* Raport dlugosci strony: suma spanow aktow pinowanych + liczba aktow. */
  const acts = [...html.matchAll(/data-sc-act="([a-z]+)"/g)].map(m => m[1]);
  const spans = [...html.matchAll(/data-sc-span="([\d.]+)"/g)].map(m => parseFloat(m[1]));
  const pinnedVh = spans.reduce((a, b) => a + b, 0);

  if (missing.length) warnings.push(`atrapy (brak pliku w sections/): ${missing.join(', ')}`);

  if (errors.length) {
    console.error('\nBUILD ZATRZYMANY\n');
    errors.forEach(e => console.error('  ' + e));
    console.error('');
    process.exit(1);
  }

  await rm(DIST, { recursive: true, force: true });
  await mkdir(DIST, { recursive: true });

  // Cache busting: kazdy deploy dostaje znacznik wersji doklejony do adresow
  // zasobow w HTML, wiec przegladarka powracajacego goscia musi pobrac swieze
  // pliki, gdy tylko odswiezy sam HTML (GitHub Pages trzyma go max 10 minut).
  const stamp = new Date().toISOString().replace(/[-:T]/g, '').slice(0, 12);
  html = html.replace(
    /(["'(])((?:assets|engine)\/[A-Za-z0-9_/.-]+\.(?:css|js|jpg|png|webp|svg))(["')])/g,
    `$1$2?v=${stamp}$3`
  );

  await writeFile(path.join(DIST, 'index.html'), html, 'utf8');
  await cp(path.join(ROOT, 'engine'), path.join(DIST, 'engine'), { recursive: true });
  await cp(path.join(ROOT, 'assets'), path.join(DIST, 'assets'), { recursive: true });

  const kb = (Buffer.byteLength(html, 'utf8') / 1024).toFixed(1);
  console.log(`\ndist/index.html  ${kb} kB`);
  console.log(`sekcje w markerach: ${found.join(', ')}`);
  console.log(`akty: ${acts.length} (${acts.join(' > ')})`);
  console.log(`scroll aktow pinowanych: ${pinnedVh.toFixed(2)} vh (+ wysokosc sekcji flow)`);
  warnings.forEach(w => console.log(`uwaga: ${w}`));
  console.log('');

  if (serve) startServer();
}

async function replaceAsync(str, re, fn) {
  const jobs = [];
  str.replace(re, (...args) => { jobs.push(fn(...args)); return ''; });
  const done = await Promise.all(jobs);
  let i = 0;
  return str.replace(re, () => done[i++]);
}

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.woff2': 'font/woff2'
};

function startServer() {
  http.createServer(async (req, res) => {
    const url = decodeURIComponent((req.url || '/').split('?')[0]);
    let file = path.join(DIST, url === '/' ? 'index.html' : url);
    if (!file.startsWith(DIST)) { res.writeHead(403).end(); return; }
    try {
      const body = await readFile(file);
      res.writeHead(200, { 'content-type': TYPES[path.extname(file)] || 'application/octet-stream' });
      res.end(body);
    } catch {
      res.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' }).end('404');
    }
  }).listen(PORT, '127.0.0.1', () => {
    console.log(`http://127.0.0.1:${PORT}\n`);
  });
}

main().catch(err => { console.error(err); process.exit(1); });
