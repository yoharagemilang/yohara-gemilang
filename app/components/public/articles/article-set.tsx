// app/components/public/articles/article-set.tsx
// Susunan 1 sampai 3 artikel: 1 lebar, 2 berdampingan (yang kanan turun), 3 satu utama dengan dua kecil di sisi. Dipakai di daftar dan "Artikel lainnya".
import { Reveal } from '../shared/reveal';
import { ArticleCard, type ArticleCardItem } from './article-card';

export function ArticleSet({ articles, headingLevel }: { articles: (ArticleCardItem & { id: string })[]; headingLevel?: 'h2' | 'h3' }) {
  const [main, ...side] = articles;
  if (!main) return null;
  if (articles.length === 1) {
    return (
      <Reveal>
        <ArticleCard article={main} variant="wide" headingLevel={headingLevel} />
      </Reveal>
    );
  }
  if (articles.length === 2) {
    return (
      <div className="grid gap-10 min-[900px]:grid-cols-12 min-[900px]:gap-14">
        <Reveal className="min-[900px]:col-span-7">
          <ArticleCard article={main} variant="main" headingLevel={headingLevel} />
        </Reveal>
        <Reveal delay={0.1} className="min-[900px]:col-span-5 min-[900px]:mt-20">
          <ArticleCard article={side[0]!} variant="main" headingLevel={headingLevel} />
        </Reveal>
      </div>
    );
  }
  return (
    <div className="grid gap-10 min-[900px]:grid-cols-[1.2fr_1fr] min-[900px]:gap-14">
      <Reveal>
        <ArticleCard article={main} variant="main" headingLevel={headingLevel} />
      </Reveal>
      <div className="grid gap-9 min-[900px]:content-start min-[900px]:gap-10">
        {side.map((a, i) => (
          <Reveal key={a.id} delay={0.1 + i * 0.1}>
            <ArticleCard article={a} variant="side" headingLevel={headingLevel} />
          </Reveal>
        ))}
      </div>
    </div>
  );
}
