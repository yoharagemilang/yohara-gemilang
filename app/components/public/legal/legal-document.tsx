// app/components/public/legal/legal-document.tsx
// Tata letak dokumen hukum: daftar isi menempel di kiri (layar lebar), pasal di kanan.
import { formatDateId } from '~/lib/format';
import { Container } from '../shared/section';
import { LEGAL_UPDATED, type LegalSection } from './legal-types';

export function LegalDocument({ sections }: { sections: LegalSection[] }) {
  return (
    <section className="pb-20 md:pb-28">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <nav aria-label="Daftar isi" className="lg:sticky lg:top-28 lg:col-span-3 lg:self-start">
            <p className="mb-2 text-[0.95rem] font-semibold">Daftar isi</p>
            <ul className="text-[0.92rem]">
              {sections.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="block rounded-md py-1.5 text-mute transition-colors hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand">
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <article className="lg:col-span-8 lg:col-start-5">
            <p className="mb-10 text-[0.92rem] text-mute">
              Terakhir diperbarui <time dateTime={LEGAL_UPDATED}>{formatDateId(LEGAL_UPDATED)}</time>
            </p>
            {sections.map((s) => (
              <section key={s.id} id={s.id} className="mb-12 scroll-mt-28 last:mb-0">
                <h2 className="mb-4 text-[1.4rem] leading-[1.25] font-semibold text-balance">{s.title}</h2>
                <div className="max-w-[68ch] space-y-4 text-[1rem] leading-[1.75] text-ink/90">
                  {s.body.map((b, j) =>
                    typeof b === 'string' ? (
                      <p key={j}>{b}</p>
                    ) : (
                      <ul key={j} className="list-disc space-y-2 pl-5 marker:text-brand">
                        {b.list.map((li) => (
                          <li key={li}>{li}</li>
                        ))}
                      </ul>
                    ),
                  )}
                </div>
              </section>
            ))}
          </article>
        </div>
      </Container>
    </section>
  );
}
