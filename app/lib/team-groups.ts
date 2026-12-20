// app/lib/team-groups.ts
// Kelompok anggota tim. Dipakai admin, skema, dan halaman Tentang; urutannya sama dengan urutan tampil.
export const TEAM_GROUPS = ['LEADERSHIP', 'CORE', 'TEAM'] as const;

export type TeamGroup = (typeof TEAM_GROUPS)[number];

export const TEAM_GROUP_LABEL: Record<TeamGroup, string> = {
  LEADERSHIP: 'Leadership',
  CORE: 'Core team',
  TEAM: 'Our team',
};
