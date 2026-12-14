// app/components/public/home/contact-section.tsx
// Penutup beranda: formulir di panel putih (kiri), ajakan dan kontak ringkas (kanan). Komponen formulir sama dengan halaman Kontak.
import { ContactForm } from '../contact/contact-form';
import { ContactInfo } from '../contact/contact-info';
import { useSite } from '../layout/use-site';
import { Reveal } from '../shared/reveal';
import { Container } from '../shared/section';

export function ContactSection({ eventTypes }: { eventTypes: string[] }) {
  const site = useSite();
  if (!site) return null;
  return (
    <section id="kontak" className="bg-soft py-20 md:py-28">
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:order-2 lg:col-span-5 lg:pt-4">
            <h2 className="text-[clamp(1.6rem,3vw,2.3rem)] leading-[1.2] font-semibold text-balance">Rencanakan acara Anda bersama kami</h2>
            <p className="mt-4 mb-10 max-w-[44ch] text-mute">Ceritakan tanggal, jumlah tamu, dan tujuan acaranya. Kami balas dengan gambaran konsep dan anggaran.</p>
            <ContactInfo site={site} />
          </Reveal>
          <Reveal delay={0.1} className="lg:order-1 lg:col-span-7">
            <div className="rounded-xl bg-white p-7 md:p-10">
              <h3 className="text-[1.4rem] leading-[1.2] font-semibold">Kirim pesan</h3>
              <p className="mt-2 mb-8 text-[0.95rem] text-mute">Isi formulir ini dan kami hubungi Anda lewat WhatsApp.</p>
              <ContactForm site={site} eventTypes={eventTypes} />
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
