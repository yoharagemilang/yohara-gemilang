// app/routes/admin/hero.tsx
import { useEffect, useState } from 'react';
import { Form, data, useNavigation } from 'react-router';
import { toast } from 'sonner';

import { SlidesField, type Slide } from '~/components/admin/slides-field';
import { Button } from '~/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '~/components/ui/card';
import { Spinner } from '~/components/ui/spinner';
import { fieldErrors, firstErrors } from '~/schemas/common';
import { heroSchema } from '~/schemas/hero';
import { getHero, saveHero } from '~/services/hero.server';
import type { Route } from './+types/hero';

export function meta(_: Route.MetaArgs) {
  return [{ title: 'Hero | Admin Yohara Gemilang' }];
}

export async function loader() {
  const hero = await getHero();
  return {
    hero: {
      slides: (hero?.slides ?? []).map((s) => ({
        media: s.media,
        captionTitle: s.captionTitle ?? '',
        captionMeta: s.captionMeta ?? '',
      })),
    },
  };
}

export async function action({ request }: Route.ActionArgs) {
  const form = Object.fromEntries(await request.formData());
  const parsed = heroSchema.safeParse(form);
  if (!parsed.success) {
    return data({ ok: false as const, errors: firstErrors(fieldErrors(parsed.error)) }, { status: 400 });
  }
  const result = await saveHero(parsed.data);
  if (!result.ok) {
    return data({ ok: false as const, errors: { [result.field]: result.message } }, { status: 400 });
  }
  return { ok: true as const, errors: {} as Record<string, string> };
}

export default function AdminHero({ loaderData, actionData }: Route.ComponentProps) {
  const { hero } = loaderData;
  const [slides, setSlides] = useState<Slide[]>(hero.slides);
  const navigation = useNavigation();
  const saving = navigation.state === 'submitting';
  const errors = actionData?.ok === false ? actionData.errors : {};

  useEffect(() => {
    if (actionData?.ok) toast.success('Hero disimpan');
    else if (actionData && !actionData.ok) toast.error('Periksa kembali isian yang bertanda merah');
  }, [actionData]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Hero</h1>
        <p className="mt-1 text-sm text-muted-foreground">Gambar dan video latar di bagian paling atas Beranda. Teks dan tombolnya diatur di kode. Perubahan tampil di situs dalam sekitar satu menit.</p>
      </div>

      <Form method="post" className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Slide</CardTitle>
            <CardDescription>Latar hero berupa carousel satu layar penuh. Slide pertama harus gambar landscape. Tiap slide punya keterangan kecil sendiri yang tampil di layar lebar.</CardDescription>
          </CardHeader>
          <CardContent>
            <SlidesField name="slides" value={slides} onChange={setSlides} error={errors.slides} />
          </CardContent>
        </Card>

        <div className="flex justify-end">
          <Button type="submit" disabled={saving}>
            {saving ? <Spinner /> : null}
            Simpan perubahan
          </Button>
        </div>
      </Form>
    </div>
  );
}
