// app/components/public/contact/contact-section.tsx
// Atas: kontak langsung di kiri, formulir di kanan. Bawah: peta selebar halaman dengan petunjuk arah.
import { Reveal } from '../shared/reveal';
import { Container } from '../shared/section';
import type { SiteInfo } from '~/services/site.server';
import { ContactForm } from './contact-form';
import { ContactInfo } from './contact-info';
import { ContactMap } from './contact-map';
import { ContactSocials } from './contact-socials';

export function ContactSection({ site, eventTypes }: { site: SiteInfo; eventTypes: string[] }) {
  return (
    <>
      <section>
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-5">
              <h2 className="text-[1.5rem] leading-[1.2] font-semibold">Hubungi langsung</h2>
              <p className="mt-2 mb-8 max-w-[38ch] text-[0.95rem] text-mute">Lebih nyaman lewat WhatsApp atau telepon? Pilih yang paling mudah bagi Anda.</p>
              <ContactInfo site={site} />
              <ContactSocials site={site} />
            </Reveal>
            <Reveal delay={0.1} className="order-first lg:order-none lg:col-span-7">
              <div className="rounded-xl bg-soft p-7 md:p-10">
                <h2 className="text-[1.5rem] leading-[1.2] font-semibold">Kirim pesan</h2>
                <p className="mt-2 mb-8 text-[0.95rem] text-mute">Isi formulir ini dan kami hubungi Anda lewat WhatsApp.</p>
                <ContactForm site={site} eventTypes={eventTypes} />
              </div>
            </Reveal>
          </div>
        </Container>
      </section>
      <section className="py-20 md:py-28">
        <Container>
          <Reveal>
            <ContactMap query={site.mapQuery} title={site.companyName} address={site.address} />
          </Reveal>
        </Container>
      </section>
    </>
  );
}
