// app/routes/public/portofolio.tsx
// Daftar portofolio: ?layanan=<id> memfilter, ?halaman=<n> memilih halaman.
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
  const data = await getPortfolioList({ serviceId, page: Number.isFinite(page) ? page : 1 });
  // Layanan tidak dikenal atau belum punya proyek terbit: kembali ke daftar lengkap
  if (serviceId && (!data.activeId || data.projects.length === 0) && !url.searchParams.has('halaman')) {
    throw redirect('/portofolio');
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
      <PageHero title="Acara yang pernah kami kerjakan" description="Pilih jenis layanan untuk menyaring proyek." />
      <PortfolioGridSection data={loaderData} />
    </>
  );
}
