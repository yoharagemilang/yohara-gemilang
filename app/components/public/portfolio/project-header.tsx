// app/components/public/portfolio/project-header.tsx
// Kepala halaman detail: tautan kembali, judul, ringkasan, dan fakta singkat proyek.
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router';

import { formatNumberId } from '~/lib/format';
import { Container } from '../shared/section';
import type { ProjectDetail } from '~/services/public/portfolio.server';

export function ProjectHeader({ project }: { project: ProjectDetail }) {
  const facts = [
    { label: 'Layanan', value: project.serviceTitle },
    { label: 'Kota', value: project.city },
    { label: 'Tahun', value: String(project.year) },
    { label: 'Jumlah tamu', value: project.guestCount ? formatNumberId(project.guestCount) : null },
  ].filter((f): f is { label: string; value: string } => !!f.value);

  return (
    <header className="pt-28 pb-12 md:pt-36 md:pb-16">
      <Container>
        <Link
          to="/portofolio"
          className="-ml-1 mb-6 inline-flex min-h-11 items-center gap-2 rounded-md px-1 text-[0.95rem] font-medium text-mute transition-colors hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
        >
          <ArrowLeft aria-hidden className="size-4" strokeWidth={1.6} />
          Semua portofolio
        </Link>
        <div className="grid gap-5 lg:grid-cols-12 lg:items-end lg:gap-16">
          <h1 className="text-[clamp(2.1rem,4.4vw,3.4rem)] leading-[1.1] font-semibold text-balance lg:col-span-8">{project.title}</h1>
          <p className="max-w-[44ch] text-[1.05rem] text-mute lg:col-span-4 lg:pb-2">{project.summary}</p>
        </div>
        <dl className="mt-12 grid grid-cols-2 gap-x-8 gap-y-7 sm:grid-cols-4">
          {facts.map((f) => (
            <div key={f.label}>
              <dt className="text-[0.88rem] text-mute">{f.label}</dt>
              <dd className="mt-1 text-[1.2rem] font-semibold tabular-nums">{f.value}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </header>
  );
}
