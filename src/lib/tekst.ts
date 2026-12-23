/** Henter mellomtitlene (<h2 id="…">…</h2>) fra et kapittel. */
export function mellomtitler(mdx = '') {
  return [...mdx.matchAll(/<h2 id="([^"]+)">([^<]+)<\/h2>/g)].map(([, id, tittel]) => ({ id, tittel }));
}
/** Gjør MDX om til ren tekst, delt opp etter mellomtittel. */
export function avsnitt(mdx = '') {
  const deler = mdx.split(/(?=<h2 id=")/);
  return deler.map((del) => {
    const [t] = mellomtitler(del);
    const tekst = del.replace(/<h2.*?<\/h2>/, '').replace(/<[^>]+>/g, ' ').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/[*]/g, '').replace(/\s+/g, ' ').trim();
    return { id: t?.id, tittel: t?.tittel, tekst };
  });
}
