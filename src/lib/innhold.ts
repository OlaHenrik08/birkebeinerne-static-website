/**
 * Alt innhold hentes gjennom disse funksjonene.
 * Sidene vet ikke hvor dataene kommer fra. Vil du bruke database senere,
 * bytter du ut innmaten her og lar resten av prosjektet være i fred.
 */
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { getCollection } from 'astro:content';
import { bilder, type Bilde, type BildeId } from '../data/bilder';
import { hendelser } from '../data/hendelser';
import { kilder } from '../data/kilder';
import { personer } from '../data/personer';
import { quiz } from '../data/quiz';

export async function hentKapitler() {
  return (await getCollection('kapitler')).sort((a, b) => a.data.rekkefolge - b.data.rekkefolge);
}
export const hentPersoner = async () => personer;
export const hentHendelser = async () => hendelser;
export const hentQuiz = async () => quiz;
export const hentKilder = async () => kilder;

export function hentBilde(id: string): Bilde & { id: string; src?: string } {
  const bilde: Bilde | undefined = bilder[id as BildeId];
  if (!bilde) throw new Error(`Ukjent bilde «${id}». Legg det til i src/data/bilder.ts.`);
  const endelse = ['webp', 'jpg', 'jpeg', 'png'].find((e) => existsSync(join(process.cwd(), 'public/bilder', `${id}.${e}`)));
  return { ...bilde, id, src: endelse ? `/bilder/${id}.${endelse}` : bilde.url };
}
