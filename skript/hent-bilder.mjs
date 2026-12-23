// Laster ned alle bildene fra Wikimedia Commons til public/bilder, så siden ikke er avhengig av andre servere.
import { existsSync } from 'node:fs';
import { mkdir, writeFile } from 'node:fs/promises';
import { bilder } from '../src/data/bilder.ts';

const mappe = new URL('../public/bilder/', import.meta.url);
await mkdir(mappe, { recursive: true });
let feil = 0;

for (const [id, bilde] of Object.entries(bilder)) {
  if (!bilde.url) { console.log(`–  ${id}: mangler, må legges inn for hånd`); continue; }
  const fil = new URL(`${id}.${bilde.url.toLowerCase().endsWith('.png') ? 'png' : 'jpg'}`, mappe);
  if (existsSync(fil)) { console.log(`✓  ${id}: finnes fra før`); continue; }
  try {
    const svar = await fetch(bilde.url, { headers: { 'User-Agent': 'birkebeinerne-nettside/1.0 (skoleprosjekt)' } });
    if (!svar.ok) throw new Error(`HTTP ${svar.status}`);
    if (!svar.headers.get('content-type')?.startsWith('image/')) throw new Error('svaret var ikke et bilde');
    await writeFile(fil, Buffer.from(await svar.arrayBuffer()));
    console.log(`✓  ${id}: lastet ned`);
  } catch (e) { feil++; console.error(`✗  ${id}: ${e.message}`); }
  await new Promise((r) => setTimeout(r, 600)); // vær snill mot serveren
}
if (feil) { console.error(`\n${feil} bilder feilet. Kjør kommandoen på nytt for å prøve dem igjen.`); process.exit(1); }
