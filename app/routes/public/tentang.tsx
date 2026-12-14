// app/routes/public/tentang.tsx
// Halaman Tentang: hanya mengambil data dan menyusun komponen di components/public/about.
import { AboutHero } from '~/components/public/about/about-hero';
import { AboutStory } from '~/components/public/about/about-story';
import { TeamSection } from '~/components/public/about/team-section';
import { VisionMission } from '~/components/public/about/vision-mission';
import { CtaBand } from '~/components/public/home/cta-band';
import { publicHeaders } from '~/lib/public-headers';
import { getAboutData } from '~/services/public/about.server';
import type { Route } from './+types/tentang';
import { breadcrumbLd, seoMeta } from '~/lib/seo';

export function loader() {
  return getAboutData();
}

export const headers = publicHeaders;

export function meta({ loaderData, matches }: Route.MetaArgs) {
  const title = loaderData?.about.title ?? 'Tentang kami';
  return seoMeta(matches, {
    title,
    description: loaderData?.about.subtitle || loaderData?.about.vision || 'Kenali tim, visi, dan cara kerja Yohara Gemilang Management sebagai event organizer.',
    path: '/tentang',
    jsonLd: [
      breadcrumbLd(matches, [
        { name: 'Beranda', path: '/' },
        { name: title, path: '/tentang' },
      ]),
    ],
  });
}

export default function Tentang({ loaderData }: Route.ComponentProps) {
  const { about, team } = loaderData;
  return (
    <>
      <AboutHero about={about} />
      <AboutStory about={about} />
      <VisionMission about={about} />
      <TeamSection team={team} />
      <CtaBand />
    </>
  );
}
