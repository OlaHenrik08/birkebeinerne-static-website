# Birkebeinerne

Informasjonsside om birkebeinerne, bygd med [Astro](https://astro.build). Resultatet er vanlige HTML-filer, så siden laster raskt og kan ligge gratis på for eksempel Cloudflare Pages, Netlify eller Vercel.

## Kom i gang

Krever Node 22.23.4 eller nyere.

```bash
npm install
npm run bilder   # laster ned bildene fra Wikimedia Commons til public/bilder
npm run dev      # http://localhost:4321
```

`npm run build` lager ferdig side i `dist/`. `npm run sjekk` ser etter typefeil.

## Mapper

| Mappe | Innhold |
| --- | --- |
| `src/content/kapitler/` | Tekstene, én MDX-fil per kapittel. En ny fil blir en ny side og havner i menyen. |
| `src/data/` | Personer, tidslinje, kartsteder, quiz, kilder og bilder |
| `src/lib/innhold.ts` | Det eneste stedet sidene henter data fra |
| `src/pages/` | Sidene |
| `src/components/`, `src/layouts/` | Byggeklosser |
| `src/styles/global.css` | Farger og fonter står øverst |
| `public/ornamenter/` | SVG-ene |

## Bilder

Et bilde vises fra `public/bilder/<nøkkel>.jpg` hvis fila finnes, ellers fra Wikimedia Commons. Mangler begge, vises en plassholder med beskrivelse.

To bilder må du finne selv:

- `never-legger.jpg`: legger surret med bjørkenever
- `statue.jpg`: statuen «Birkebeinere» i Lillehammer. Ta gjerne bildet selv, og sjekk rettighetene før du publiserer. Kunstneren har opphavsrett til verket.

Legg også inn `skaper` og `lisens` for dem i `src/data/bilder.ts`.

## Lenker i teksten

Skriv `[Kong Sverre](/kong-sverre/)` eller `[slaget](/slagene/#fimreite)`. Mellomtitler skrives som `<h2 id="fimreite">…</h2>` for å kunne lenkes til. Lenkekortene som vises når man peker, lages automatisk.

## Database og Docker senere

Sidene henter alt gjennom asynkrone funksjoner i `src/lib/innhold.ts`. Når du vil ha database:

1. Kjør `npx astro add node` for å få en server.
2. Bytt innmaten i for eksempel `hentPersoner()` med et databasekall. Behold formen på dataene, så slipper du å endre sidene.
3. Sett `export const prerender = false` på sidene som skal hente ferske data ved hvert besøk. Resten forblir statiske.
4. Legg tilkoblingen i `.env`. Fila er allerede med i `.gitignore`.

For Docker trenger du da bare et Node-bilde som kjører `npm ci`, `npm run build` og `node dist/server/entry.mjs`. Uten database holder det å servere `dist/` med for eksempel Nginx.
