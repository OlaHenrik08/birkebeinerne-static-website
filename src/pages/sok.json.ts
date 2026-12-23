import { hentHendelser, hentKapitler, hentPersoner } from '../lib/innhold';
import { avsnitt } from '../lib/tekst';
export async function GET() {
  const ut: { t: string; s: string; u: string; x: string }[] = [];
  for (const k of await hentKapitler())
    for (const a of avsnitt(k.body)) ut.push({ t: a.tittel ?? k.data.tittel, s: a.tittel ? k.data.tittel : 'Kapittel', u: `/${k.id}/${a.id ? '#' + a.id : ''}`, x: (a.id ? '' : k.data.ingress + ' ') + a.tekst });
  for (const p of await hentPersoner()) ut.push({ t: p.navn, s: 'Person', u: `/personer/#${p.id}`, x: `${p.rolle}. ${p.tekst}` });
  for (const h of await hentHendelser()) ut.push({ t: `${h.aar}: ${h.tittel}`, s: 'Tidslinje', u: h.lenke ?? '/tidslinje/', x: h.tekst });
  return Response.json(ut);
}
