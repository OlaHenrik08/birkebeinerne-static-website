import { hentKapitler, hentPersoner } from '../lib/innhold';
import { avsnitt } from '../lib/tekst';
const kort = (t: string) => (t.length < 190 ? t : t.slice(0, 190).replace(/\s\S*$/, '') + ' …');
export async function GET() {
  const ut: Record<string, { tittel: string; tekst: string }> = {};
  for (const k of await hentKapitler()) {
    ut[`/${k.id}/`] = { tittel: k.data.tittel, tekst: k.data.ingress };
    for (const a of avsnitt(k.body)) if (a.id) ut[`/${k.id}/#${a.id}`] = { tittel: a.tittel!, tekst: kort(a.tekst) };
  }
  for (const p of await hentPersoner()) ut[`/personer/#${p.id}`] = { tittel: p.navn, tekst: `${p.rolle}. ${p.tekst}` };
  return Response.json(ut);
}
