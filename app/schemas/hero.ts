// app/schemas/hero.ts
import { z } from 'zod';
import { MAX_HERO_SLIDES } from '~/lib/image-rules';
import { optionalText } from './common';

const slideSchema = z.object({
  mediaId: z.string().min(1),
  captionTitle: optionalText(80),
  captionMeta: optionalText(120),
});

export type HeroSlideInput = z.infer<typeof slideSchema>;

/** Slide dikirim sebagai satu kolom JSON dari form. */
const slidesField = z
  .string()
  .default('[]')
  .transform((raw, ctx) => {
    try {
      return JSON.parse(raw) as unknown;
    } catch {
      ctx.addIssue({ code: 'custom', message: 'Data slide tidak valid' });
      return z.NEVER;
    }
  })
  .pipe(z.array(slideSchema).max(MAX_HERO_SLIDES, `Maksimal ${MAX_HERO_SLIDES} slide`));

/** Hanya slide gambar. Teks dan tombol hero ditulis langsung di kode. */
export const heroSchema = z
  .object({
    slides: slidesField,
  })
  .superRefine((v, ctx) => {
    const ids = v.slides.map((s) => s.mediaId);
    if (new Set(ids).size !== ids.length) {
      ctx.addIssue({ code: 'custom', path: ['slides'], message: 'Ada slide yang sama dipakai dua kali' });
    }
  });

export type HeroInput = z.infer<typeof heroSchema>;
