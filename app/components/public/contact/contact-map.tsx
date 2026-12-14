// app/components/public/contact/contact-map.tsx
// Peta Google Maps (embed tanpa API key) selebar halaman, dengan alamat dan petunjuk arah di bawahnya.
// Peta dimuat malas agar halaman tetap ringan.

export function ContactMap({ query, title, address }: { query: string; title: string; address?: string }) {
  if (!query.trim()) return null;
  const q = encodeURIComponent(query);
  const src = `https://www.google.com/maps?q=${q}&output=embed`;
  const directions = `https://www.google.com/maps/dir/?api=1&destination=${q}`;
  return (
    <div>
      <div className="aspect-4/3 overflow-hidden rounded-xl bg-soft md:aspect-21/9">
        <iframe src={src} title={`Peta lokasi ${title}`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="size-full border-0" />
      </div>
      <div className="mt-5 flex flex-col gap-x-10 gap-y-1 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <p className="text-[1.05rem] font-semibold">Lokasi kami</p>
          {address ? <p className="mt-0.5 text-[0.95rem] text-mute">{address}</p> : null}
        </div>
        <a
          href={directions}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 shrink-0 items-center text-[0.95rem] font-semibold underline decoration-line decoration-2 underline-offset-[7px] transition-colors hover:decoration-brand focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
        >
          Petunjuk arah
          <span className="sr-only"> (buka di Google Maps, tab baru)</span>
        </a>
      </div>
    </div>
  );
}
