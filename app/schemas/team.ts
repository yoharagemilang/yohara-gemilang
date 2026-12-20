// app/schemas/team.ts
import { z } from 'zod';
import { TEAM_GROUPS } from '~/lib/team-groups';
import { optionalId, optionalText, optionalUrl, requiredText } from './common';

export const teamSchema = z
  .object({
    name: requiredText('Nama', 80),
    position: z.string().trim().max(80, 'Jabatan terlalu panjang').default(''),
    group: z.enum(TEAM_GROUPS),
    bio: optionalText(500),
    photoId: optionalId,
    instagramUrl: optionalUrl(['instagram.com']),
    linkedinUrl: optionalUrl(['linkedin.com']),
    isPublished: z.preprocess((v) => v === 'on' || v === 'true', z.boolean()),
  })
  .superRefine((v, ctx) => {
    // Foto tim besar (Our team) tidak punya jabatan.
    if (v.group !== 'TEAM' && !v.position) ctx.addIssue({ code: 'custom', path: ['position'], message: 'Jabatan wajib diisi' });
  });

export type TeamInput = z.infer<typeof teamSchema>;
