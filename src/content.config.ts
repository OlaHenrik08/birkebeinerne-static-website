import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const kapitler = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/kapitler' }),
  schema: z.object({
    tittel: z.string(),
    meny: z.string(),
    rekkefolge: z.number(),
    periode: z.string(),
    ingress: z.string(),
    /** Filnavn i public/ornamenter, uten .svg */
    symbol: z.string(),
    /** Nøkkel i src/data/bilder.ts */
    bilde: z.string(),
    side: z.enum(['birkebeiner', 'motstander']).default('birkebeiner'),
    fakta: z.array(z.object({ navn: z.string(), verdi: z.string() })),
    /** Nøkler i src/data/kilder.ts */
    kilder: z.array(z.string()),
  }),
});

export const collections = { kapitler };
