// app/lib/admin-page.ts
// Penomoran halaman tabel admin: 10 baris per halaman, halaman dibaca dari ?halaman=.
export const ADMIN_PAGE_SIZE = 10;

export function parsePage(url: URL) {
  const n = Number.parseInt(url.searchParams.get('halaman') ?? '1', 10);
  return Number.isFinite(n) && n > 0 ? n : 1;
}

export function pageCount(total: number, pageSize = ADMIN_PAGE_SIZE) {
  return Math.max(1, Math.ceil(total / pageSize));
}
