"use client";

import { useMemo, useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { ImageField } from "@/components/admin/image-field";
import { Button, Field, Input, Select, Textarea } from "@/components/admin/ui";
import type { IconName } from "@/content/types";

const ICONS: IconName[] = [
  "wrench",
  "layers",
  "paint-roller",
  "hard-hat",
  "factory",
  "package",
  "shield-check",
  "settings",
  "badge-check",
  "clock",
  "target",
  "hammer",
];

type Section = { icon: string; title: string; body: string };
type UseItem = { title: string; description: string };

export type ServiceFormValues = {
  title: string;
  slug: string;
  summary: string;
  image: string;
  icon: string;
  overview: string;
  usesIntro: string;
  usesOutro: string;
  published: boolean;
  sections: Section[];
  uses: UseItem[];
  gallery: string[];
};

export function ServiceForm({
  action,
  initial,
  submitLabel,
}: {
  action: (formData: FormData) => Promise<void>;
  initial?: Partial<ServiceFormValues>;
  submitLabel: string;
}) {
  const [image, setImage] = useState(initial?.image ?? "");
  const [sections, setSections] = useState<Section[]>(
    initial?.sections?.length ? initial.sections : [{ icon: "badge-check", title: "", body: "" }],
  );
  const [uses, setUses] = useState<UseItem[]>(initial?.uses ?? []);
  const [gallery, setGallery] = useState<string[]>(initial?.gallery?.length ? initial.gallery : []);

  const sectionsJson = useMemo(() => JSON.stringify(sections), [sections]);
  const usesJson = useMemo(() => JSON.stringify(uses), [uses]);
  const galleryJson = useMemo(() => JSON.stringify(gallery.filter(Boolean)), [gallery]);

  return (
    <form action={action} className="space-y-8">
      <input type="hidden" name="sectionsJson" value={sectionsJson} />
      <input type="hidden" name="usesJson" value={usesJson} />
      <input type="hidden" name="galleryJson" value={galleryJson} />
      <input type="hidden" name="image" value={image} />

      <div className="grid gap-4 lg:grid-cols-2">
        <Field label="Title" htmlFor="title">
          <Input id="title" name="title" required defaultValue={initial?.title} />
        </Field>
        <Field label="Slug" htmlFor="slug" hint="URL path, e.g. frp-scrubbers">
          <Input id="slug" name="slug" defaultValue={initial?.slug} placeholder="auto-from-title" />
        </Field>
        <Field label="Summary" htmlFor="summary">
          <Input id="summary" name="summary" required defaultValue={initial?.summary} />
        </Field>
        <Field label="Icon" htmlFor="icon">
          <Select id="icon" name="icon" defaultValue={initial?.icon ?? "wrench"}>
            {ICONS.map((icon) => (
              <option key={icon} value={icon}>
                {icon}
              </option>
            ))}
          </Select>
        </Field>
      </div>

      <Field label="Overview" htmlFor="overview">
        <Textarea id="overview" name="overview" required defaultValue={initial?.overview} rows={5} />
      </Field>

      <ImageField label="Cover image" value={image} onChange={setImage} folder="services" required />

      <label className="flex items-center gap-2 text-sm font-medium text-navy-900">
        <input
          type="checkbox"
          name="published"
          defaultChecked={initial?.published ?? true}
          className="size-4 rounded border-navy-900/20 text-brand-500"
        />
        Published on the website
      </label>

      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-lg font-semibold text-navy-900">Feature sections</h2>
          <Button
            type="button"
            variant="secondary"
            size="sm"
            onClick={() => setSections((s) => [...s, { icon: "badge-check", title: "", body: "" }])}
          >
            <Plus className="size-3.5" /> Add section
          </Button>
        </div>
        {sections.map((section, i) => (
          <div key={i} className="grid gap-3 rounded-xl border border-navy-900/8 p-4">
            <div className="flex items-start justify-between gap-3">
              <Field label="Section title">
                <Input
                  value={section.title}
                  onChange={(e) => setSections((all) => all.map((s, idx) => (idx === i ? { ...s, title: e.target.value } : s)))}
                />
              </Field>
              <button
                type="button"
                className="mt-7 text-red-600"
                onClick={() => setSections((all) => all.filter((_, idx) => idx !== i))}
                aria-label="Remove section"
              >
                <Trash2 className="size-4" />
              </button>
            </div>
            <Field label="Icon">
              <Select
                value={section.icon}
                onChange={(e) => setSections((all) => all.map((s, idx) => (idx === i ? { ...s, icon: e.target.value } : s)))}
              >
                {ICONS.map((icon) => (
                  <option key={icon} value={icon}>
                    {icon}
                  </option>
                ))}
              </Select>
            </Field>
            <Field label="Body">
              <Textarea
                value={section.body}
                onChange={(e) => setSections((all) => all.map((s, idx) => (idx === i ? { ...s, body: e.target.value } : s)))}
                rows={3}
              />
            </Field>
          </div>
        ))}
      </section>

      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-lg font-semibold text-navy-900">Where it is used</h2>
          <Button type="button" variant="secondary" size="sm" onClick={() => setUses((u) => [...u, { title: "", description: "" }])}>
            <Plus className="size-3.5" /> Add use
          </Button>
        </div>
        <Field label="Uses intro" htmlFor="usesIntro">
          <Textarea id="usesIntro" name="usesIntro" defaultValue={initial?.usesIntro} rows={2} />
        </Field>
        {uses.map((use, i) => (
          <div key={i} className="grid gap-3 rounded-xl border border-navy-900/8 p-4 sm:grid-cols-[1fr_2fr_auto]">
            <Input
              placeholder="Title"
              value={use.title}
              onChange={(e) => setUses((all) => all.map((u, idx) => (idx === i ? { ...u, title: e.target.value } : u)))}
            />
            <Input
              placeholder="Description"
              value={use.description}
              onChange={(e) => setUses((all) => all.map((u, idx) => (idx === i ? { ...u, description: e.target.value } : u)))}
            />
            <button type="button" className="text-red-600" onClick={() => setUses((all) => all.filter((_, idx) => idx !== i))} aria-label="Remove use">
              <Trash2 className="size-4" />
            </button>
          </div>
        ))}
        <Field label="Uses outro" htmlFor="usesOutro">
          <Textarea id="usesOutro" name="usesOutro" defaultValue={initial?.usesOutro} rows={2} />
        </Field>
      </section>

      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-lg font-semibold text-navy-900">Service gallery</h2>
          <Button type="button" variant="secondary" size="sm" onClick={() => setGallery((g) => [...g, ""])}>
            <Plus className="size-3.5" /> Add image
          </Button>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {gallery.map((src, i) => (
            <div key={i} className="rounded-xl border border-navy-900/8 p-4">
              <div className="mb-2 flex justify-end">
                <button type="button" className="text-red-600" onClick={() => setGallery((all) => all.filter((_, idx) => idx !== i))} aria-label="Remove">
                  <Trash2 className="size-4" />
                </button>
              </div>
              <ImageField
                label={`Image ${i + 1}`}
                value={src}
                onChange={(next) => setGallery((all) => all.map((g, idx) => (idx === i ? next : g)))}
                folder="services"
              />
            </div>
          ))}
        </div>
      </section>

      <Button type="submit">{submitLabel}</Button>
    </form>
  );
}
