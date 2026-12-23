// Meny på små skjermer
const knapp = document.querySelector<HTMLButtonElement>('.menyknapp')!;
const meny = document.querySelector<HTMLElement>('#meny')!;
const kapitler = meny.querySelector<HTMLDetailsElement>('.kapittelmeny')!;
const smal = matchMedia('(max-width: 860px)');

function settMeny(apen: boolean) {
  knapp.setAttribute('aria-expanded', String(apen));
  meny.classList.toggle('apen', apen);
}
knapp.addEventListener('click', () => {
  const apen = knapp.getAttribute('aria-expanded') !== 'true';
  settMeny(apen);
  if (apen) kapitler.open = true;
});
document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape') return;
  if (kapitler.open && !smal.matches) { kapitler.open = false; kapitler.querySelector('summary')!.focus(); }
  if (meny.classList.contains('apen')) { settMeny(false); knapp.focus(); }
  skjul();
});
document.addEventListener('click', (e) => {
  if (!smal.matches && !kapitler.contains(e.target as Node)) kapitler.open = false;
});

// Forhåndsvisning når man peker på en lenke i teksten
type Kort = { tittel: string; tekst: string };
let kort: Record<string, Kort> | undefined;
let boble: HTMLDivElement | undefined;
let venter = 0;
function skjul() { clearTimeout(venter); boble?.remove(); boble = undefined; }

async function vis(lenke: HTMLAnchorElement) {
  kort ??= await fetch('/forhandsvisning.json').then((r) => r.json()).catch(() => ({}));
  const url = new URL(lenke.href);
  const k = kort![url.pathname + url.hash] ?? kort![url.pathname];
  if (!k || !lenke.matches(':hover, :focus-visible')) return;
  skjul();
  boble = document.createElement('div');
  boble.className = 'boble';
  boble.setAttribute('aria-hidden', 'true');
  const t = document.createElement('strong'); t.textContent = k.tittel;
  const p = document.createElement('p'); p.textContent = k.tekst;
  boble.append(t, p);
  document.body.append(boble);
  const r = lenke.getClientRects()[0];
  const { offsetWidth: b, offsetHeight: h } = boble;
  boble.style.left = `${Math.max(12, Math.min(r.left, innerWidth - b - 12))}px`;
  boble.style.top = `${r.top > h + 20 ? r.top - h - 10 : r.bottom + 10}px`;
}
if (matchMedia('(hover: hover)').matches) {
  document.querySelectorAll<HTMLAnchorElement>('.prosa a[href^="/"]').forEach((a) => {
    const start = () => { clearTimeout(venter); venter = window.setTimeout(() => vis(a), 250); };
    a.addEventListener('mouseenter', start); a.addEventListener('focus', start);
    a.addEventListener('mouseleave', skjul); a.addEventListener('blur', skjul);
  });
  addEventListener('scroll', skjul, { passive: true });
}
