"use client";

import { useState } from "react";
import { updateGalleryMeta } from "@/app/admin/actions/gallery";
import { ImageField } from "@/components/admin/image-field";
import { Button, Field, Input, Textarea } from "@/components/admin/ui";

type Meta = {
  hero: { title: string; subtitle: string; image: string };
  eyebrow: string;
  title: string;
  subtitle: string;
  pageSize: number;
};

export function GalleryMetaForm({ initial }: { initial: Meta }) {
  const [heroImage, setHeroImage] = useState(initial.hero.image);
  const [saved, setSaved] = useState(false);

  return (
    <form
      action={async (fd) => {
        fd.set("heroImage", heroImage);
        await updateGalleryMeta(fd);
        setSaved(true);
        setTimeout(() => setSaved(false), 2500);
      }}
      className="grid gap-4 lg:grid-cols-2"
    >
      <Field label="Hero title" htmlFor="heroTitle">
        <Input id="heroTitle" name="heroTitle" defaultValue={initial.hero.title} required />
      </Field>
      <Field label="Page size" htmlFor="pageSize">
        <Input id="pageSize" name="pageSize" type="number" min={6} max={60} defaultValue={initial.pageSize} />
      </Field>
      <div className="lg:col-span-2">
        <Field label="Hero subtitle" htmlFor="heroSubtitle">
          <Textarea id="heroSubtitle" name="heroSubtitle" defaultValue={initial.hero.subtitle} rows={2} />
        </Field>
      </div>
      <div className="lg:col-span-2">
        <ImageField label="Hero image" value={heroImage} onChange={setHeroImage} folder="gallery" required />
      </div>
      <Field label="Eyebrow" htmlFor="eyebrow">
        <Input id="eyebrow" name="eyebrow" defaultValue={initial.eyebrow} />
      </Field>
      <Field label="Section title" htmlFor="title">
        <Input id="title" name="title" defaultValue={initial.title} />
      </Field>
      <div className="lg:col-span-2">
        <Field label="Section subtitle" htmlFor="subtitle">
          <Input id="subtitle" name="subtitle" defaultValue={initial.subtitle} />
        </Field>
      </div>
      <div className="flex items-center gap-3 lg:col-span-2">
        <Button type="submit">Save gallery copy</Button>
        {saved && <span className="text-sm text-emerald-700">Saved.</span>}
      </div>
    </form>
  );
}
