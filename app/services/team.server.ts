// app/services/team.server.ts
import { db } from '~/lib/db.server';
import type { TeamInput } from '~/schemas/team';
import { getMediaDims, mediaSelect, moveInOrder, type ServiceResult } from './helpers.server';
import { deleteMediaIfUnused } from './media.server';

const order = [{ group: 'asc' }, { sortOrder: 'asc' }, { createdAt: 'asc' }] as const;
const inGroup = [{ sortOrder: 'asc' }, { createdAt: 'asc' }] as const;

async function nextSortOrder(group: TeamInput['group']) {
  const last = await db.teamMember.findFirst({ where: { group }, orderBy: { sortOrder: 'desc' }, select: { sortOrder: true } });
  return (last?.sortOrder ?? -1) + 1;
}

export function listTeam() {
  return db.teamMember.findMany({
    orderBy: [...order],
    include: { photo: { select: mediaSelect } },
  });
}

async function checkPhoto(photoId: string | null): Promise<ServiceResult> {
  if (photoId && !(await getMediaDims(photoId))) {
    return { ok: false, field: 'photoId', message: 'Foto tidak ditemukan, pilih ulang' };
  }
  return { ok: true };
}

export async function createMember(input: TeamInput): Promise<ServiceResult> {
  const check = await checkPhoto(input.photoId);
  if (!check.ok) return check;
  await db.teamMember.create({ data: { ...input, sortOrder: await nextSortOrder(input.group) } });
  return { ok: true };
}

export async function updateMember(id: string, input: TeamInput): Promise<ServiceResult> {
  const current = await db.teamMember.findUnique({ where: { id }, select: { photoId: true, group: true } });
  if (!current) return { ok: false, message: 'Anggota tim tidak ditemukan' };
  const check = await checkPhoto(input.photoId);
  if (!check.ok) return check;
  const moved = current.group !== input.group;
  await db.teamMember.update({ where: { id }, data: moved ? { ...input, sortOrder: await nextSortOrder(input.group) } : input });
  if (current.photoId && current.photoId !== input.photoId) await deleteMediaIfUnused(current.photoId);
  return { ok: true };
}

export function setMemberPublished(id: string, isPublished: boolean) {
  return db.teamMember.update({ where: { id }, data: { isPublished } });
}

export async function deleteMember(id: string) {
  const current = await db.teamMember.findUnique({ where: { id }, select: { photoId: true } });
  if (!current) return;
  await db.teamMember.delete({ where: { id } });
  await deleteMediaIfUnused(current.photoId);
}

export async function moveMember(id: string, dir: 'up' | 'down') {
  const current = await db.teamMember.findUnique({ where: { id }, select: { group: true } });
  if (!current) return;
  const all = await db.teamMember.findMany({ where: { group: current.group }, orderBy: [...inGroup], select: { id: true } });
  const next = moveInOrder(
    all.map((m) => m.id),
    id,
    dir,
  );
  if (!next) return;
  await db.$transaction(next.map((mid, index) => db.teamMember.update({ where: { id: mid }, data: { sortOrder: index } })));
}

export async function reorderMembers(ids: string[]) {
  await db.$transaction(ids.map((id, index) => db.teamMember.update({ where: { id }, data: { sortOrder: index } })));
}
