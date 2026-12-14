// app/components/public/shared/error-view.tsx
// Dipakai sebagai ErrorBoundary rute anak, jadi navbar dan footer tetap tampil.
import { isRouteErrorResponse, Link } from 'react-router';

import { cta } from './cta';
import { PageHero } from './page-hero';

const quickLinks = [
  { to: '/layanan', label: 'Layanan' },
  { to: '/portofolio', label: 'Portofolio' },
  { to: '/artikel', label: 'Artikel' },
  { to: '/kontak', label: 'Kontak' },
] as const;

export function PublicErrorView({ error }: { error: unknown }) {
  const notFound = isRouteErrorResponse(error) && error.status === 404;
  return (
    <PageHero
      title={notFound ? 'Halaman tidak ditemukan' : 'Terjadi kesalahan'}
      description={notFound ? 'Alamat yang Anda buka tidak tersedia atau sudah dipindahkan.' : 'Maaf, ada masalah yang tidak terduga. Silakan coba lagi sebentar lagi.'}
    >
      <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-2 pb-12 md:pb-20">
        <Link to="/" className={cta('red')}>
          Kembali ke beranda
        </Link>
        {quickLinks.map((l) => (
          <Link
            key={l.to}
            to={l.to}
            className="inline-flex min-h-11 items-center text-[0.95rem] font-semibold underline decoration-line decoration-2 underline-offset-[7px] transition-colors hover:decoration-brand focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
          >
            {l.label}
          </Link>
        ))}
      </div>
    </PageHero>
  );
}
