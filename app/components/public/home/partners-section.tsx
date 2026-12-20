// app/components/public/home/partners-section.tsx
import { Container } from '../shared/section';
import { PartnerMarquee } from '../partners/partner-marquee';
import type { HomeData } from '~/services/public/home.server';

export function PartnersSection({ partners }: { partners: HomeData['partners'] }) {
  if (partners.length === 0) return null;
  return (
    <section aria-label="Klien dan mitra" className="border-y border-line py-14">
      <Container>
        <h2 className="mx-auto max-w-2xl text-balance text-center text-2xl font-bold leading-tight tracking-tight text-ink md:text-3xl">Kami menciptakan pengalaman acara yang tak terlupakan</h2>
        <p className="mb-8 mt-3 text-center text-[0.9rem] font-semibold text-mute">Dipercaya oleh:</p>
      </Container>
      <PartnerMarquee partners={partners} />
    </section>
  );
}
