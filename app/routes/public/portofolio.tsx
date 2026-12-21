// app/routes/public/portofolio.tsx
// Daftar portofolio: ?layanan=<id> dan ?tahun=<yyyy> memfilter, ?halaman=<n> memilih halaman.
import { redirect } from 'react-router';

import { PortfolioGridSection } from '~/components/public/portfolio/portfolio-grid-section';
import { PageHero } from '~/components/public/shared/page-hero';
import { publicHeaders } from '~/lib/public-headers';
import { getPortfolioList } from '~/services/public/portfolio.server';
import type { Route } from './+types/portofolio';
import { breadcrumbLd, seoMeta } from '~/lib/seo';

export async function loader({ request }: Route.LoaderArgs) {
  const url = new URL(request.url);
  const page = Number.parseInt(url.searchParams.get('halaman') ?? '1', 10);
  const serviceId = url.searchParams.get('layanan');
  const yearParam = url.searchParams.get('tahun');
  const year = yearParam ? Number.parseInt(yearParam, 10) : null;
  const data = await getPortfolioList({ serviceId, year: year !== null && Number.isFinite(year) ? year : null, page: Number.isFinite(page) ? page : 1 });
  // Layanan atau tahun tidak dikenal: buang dari alamat dan tampilkan sisanya
  if ((serviceId && !data.activeId) || (yearParam && !data.activeYear)) {
    const qs = new URLSearchParams();
    if (data.activeId) qs.set('layanan', data.activeId);
    if (data.activeYear) qs.set('tahun', String(data.activeYear));
    const q = qs.toString();
    throw redirect(q ? `/portofolio?${q}` : '/portofolio');
  }
  return data;
}

export const headers = publicHeaders;

export function meta({ matches }: Route.MetaArgs) {
  return seoMeta(matches, {
    title: 'Portofolio',
    description: 'Kumpulan acara yang pernah kami kerjakan, dari gathering perusahaan sampai pernikahan dan konser.',
    path: '/portofolio',
    jsonLd: [
      breadcrumbLd(matches, [
        { name: 'Beranda', path: '/' },
        { name: 'Portofolio', path: '/portofolio' },
      ]),
    ],
  });
}

export default function Portofolio({ loaderData }: Route.ComponentProps) {
  return (
    <>
      <PageHero title="Acara yang pernah kami kerjakan" description="Pilih layanan dan tahun untuk menyaring proyek." />
      <PortfolioGridSection data={loaderData} />
    </>
  );
}
