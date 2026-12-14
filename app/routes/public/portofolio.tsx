// app/routes/public/portofolio.tsx
// Daftar portofolio: ?layanan=<id> memfilter, ?halaman=<n> memilih halaman.
import { PortfolioGridSection } from '~/components/public/portfolio/portfolio-grid-section';
import { PageHero } from '~/components/public/shared/page-hero';
import { publicHeaders } from '~/lib/public-headers';
import { getPortfolioList } from '~/services/public/portfolio.server';
import type { Route } from './+types/portofolio';
import { breadcrumbLd, seoMeta } from '~/lib/seo';

export function loader({ request }: Route.LoaderArgs) {
  const url = new URL(request.url);
  const page = Number.parseInt(url.searchParams.get('halaman') ?? '1', 10);
  return getPortfolioList({
    serviceId: url.searchParams.get('layanan'),
    page: Number.isFinite(page) ? page : 1,
  });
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
