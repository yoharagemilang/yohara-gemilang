// app/components/public/articles/article-body.tsx
// Foto sampul dan isi artikel. Jarak bawah dibuat sendiri karena bagian berikutnya bisa berlatar abu.
import { CldImage } from '~/components/cld-image';
import type { ArticleDetail } from '~/services/public/article.server';
import { Prose } from '../shared/prose';
import { Container } from '../shared/section';

export function ArticleBody({ article }: { article: ArticleDetail }) {
  if (!article.cover && !article.contentHtml) return null;
  return (
    <Container className="pt-2 pb-20 md:pt-4 md:pb-28">
      {article.cover ? (
        <div className="relative aspect-video overflow-hidden rounded-xl bg-soft md:aspect-21/9">
          <CldImage media={article.cover} priority widths={[640, 960, 1280, 1800]} sizes="(min-width: 1280px) 1120px, 100vw" className="absolute inset-0 size-full object-cover" />
        </div>
      ) : null}
      {article.contentHtml ? (
        <div className="mt-12 grid md:mt-16 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7 lg:col-start-4">
            <Prose html={article.contentHtml} />
          </div>
        </div>
      ) : null}
    </Container>
  );
}
