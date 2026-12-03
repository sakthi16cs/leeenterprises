"use client";

import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { ImageField } from "@/components/admin/image-field";
import { Button, Field, Input, Select, Textarea } from "@/components/admin/ui";
import type {
  AboutContent,
  ContactContent,
  HomeContent,
  IconName,
  ServicesPageContent,
} from "@/content/types";
import type { PageKey } from "@/app/admin/actions/pages";

const ICONS: IconName[] = [
  "wrench",
  "layers",
  "paint-roller",
  "hard-hat",
  "factory",
  "package",
  "shield-check",
  "settings",
  "handshake",
  "trophy",
  "users",
  "eye",
  "target",
  "award",
  "repeat",
  "clipboard",
  "badge-check",
  "hammer",
  "clock",
];

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="space-y-4 rounded-2xl border border-navy-900/8 p-5">
      <h2 className="font-display text-lg font-semibold text-navy-900">{title}</h2>
      {children}
    </section>
  );
}

function LinkFields({
  labelPrefix,
  value,
  onChange,
}: {
  labelPrefix: string;
  value: { label: string; href: string };
  onChange: (v: { label: string; href: string }) => void;
}) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      <Field label={`${labelPrefix} label`}>
        <Input value={value.label} onChange={(e) => onChange({ ...value, label: e.target.value })} />
      </Field>
      <Field label={`${labelPrefix} link`}>
        <Input value={value.href} onChange={(e) => onChange({ ...value, href: e.target.value })} />
      </Field>
    </div>
  );
}

function StringList({
  label,
  items,
  onChange,
  placeholder,
}: {
  label: string;
  items: string[];
  onChange: (items: string[]) => void;
  placeholder?: string;
}) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-navy-900">{label}</p>
        <Button type="button" size="sm" variant="secondary" onClick={() => onChange([...items, ""])}>
          <Plus className="size-3.5" /> Add
        </Button>
      </div>
      {items.map((item, i) => (
        <div key={i} className="flex gap-2">
          <Input
            value={item}
            placeholder={placeholder}
            onChange={(e) => onChange(items.map((x, idx) => (idx === i ? e.target.value : x)))}
          />
          <button type="button" className="text-red-600" onClick={() => onChange(items.filter((_, idx) => idx !== i))} aria-label="Remove">
            <Trash2 className="size-4" />
          </button>
        </div>
      ))}
    </div>
  );
}

function SaveBar({ saved }: { saved: boolean }) {
  return (
    <div className="flex items-center gap-3">
      <Button type="submit">Save page</Button>
      {saved && <span className="text-sm text-emerald-700">Saved.</span>}
    </div>
  );
}

function useSaveAction(action: (formData: FormData) => Promise<void>, buildJson: () => unknown) {
  const [saved, setSaved] = useState(false);
  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData();
    fd.set("json", JSON.stringify(buildJson()));
    await action(fd);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  }
  return { saved, onSubmit };
}

function HomeForm({ initial, action }: { initial: HomeContent; action: (fd: FormData) => Promise<void> }) {
  const [data, setData] = useState(initial);
  const { saved, onSubmit } = useSaveAction(action, () => data);

  return (
    <form onSubmit={onSubmit} className="space-y-6">
      <Section title="Hero">
        <div className="grid gap-4 lg:grid-cols-2">
          <Field label="Eyebrow">
            <Input value={data.hero.eyebrow} onChange={(e) => setData({ ...data, hero: { ...data.hero, eyebrow: e.target.value } })} />
          </Field>
          <Field label="Highlight word">
            <Input value={data.hero.highlight} onChange={(e) => setData({ ...data, hero: { ...data.hero, highlight: e.target.value } })} />
          </Field>
          <Field label="Title">
            <Input value={data.hero.title} onChange={(e) => setData({ ...data, hero: { ...data.hero, title: e.target.value } })} />
          </Field>
          <Field label="Description">
            <Textarea value={data.hero.description} onChange={(e) => setData({ ...data, hero: { ...data.hero, description: e.target.value } })} rows={3} />
          </Field>
        </div>
        <ImageField label="Hero image" value={data.hero.image} folder="pages" onChange={(image) => setData({ ...data, hero: { ...data.hero, image } })} />
        <LinkFields labelPrefix="Primary button" value={data.hero.primaryCta} onChange={(primaryCta) => setData({ ...data, hero: { ...data.hero, primaryCta } })} />
        <LinkFields labelPrefix="Secondary button" value={data.hero.secondaryCta} onChange={(secondaryCta) => setData({ ...data, hero: { ...data.hero, secondaryCta } })} />
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-navy-900">Highlights</p>
            <Button
              type="button"
              size="sm"
              variant="secondary"
              onClick={() =>
                setData({
                  ...data,
                  hero: { ...data.hero, highlights: [...data.hero.highlights, { icon: "shield-check", title: "", subtitle: "" }] },
                })
              }
            >
              <Plus className="size-3.5" /> Add
            </Button>
          </div>
          {data.hero.highlights.map((h, i) => (
            <div key={i} className="grid gap-2 rounded-xl border border-navy-900/8 p-3 sm:grid-cols-[140px_1fr_1fr_auto]">
              <Select
                value={h.icon}
                onChange={(e) =>
                  setData({
                    ...data,
                    hero: {
                      ...data.hero,
                      highlights: data.hero.highlights.map((x, idx) => (idx === i ? { ...x, icon: e.target.value as IconName } : x)),
                    },
                  })
                }
              >
                {ICONS.map((icon) => (
                  <option key={icon} value={icon}>
                    {icon}
                  </option>
                ))}
              </Select>
              <Input
                placeholder="Title"
                value={h.title}
                onChange={(e) =>
                  setData({
                    ...data,
                    hero: {
                      ...data.hero,
                      highlights: data.hero.highlights.map((x, idx) => (idx === i ? { ...x, title: e.target.value } : x)),
                    },
                  })
                }
              />
              <Input
                placeholder="Subtitle"
                value={h.subtitle}
                onChange={(e) =>
                  setData({
                    ...data,
                    hero: {
                      ...data.hero,
                      highlights: data.hero.highlights.map((x, idx) => (idx === i ? { ...x, subtitle: e.target.value } : x)),
                    },
                  })
                }
              />
              <button
                type="button"
                className="text-red-600"
                onClick={() => setData({ ...data, hero: { ...data.hero, highlights: data.hero.highlights.filter((_, idx) => idx !== i) } })}
              >
                <Trash2 className="size-4" />
              </button>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Services teaser">
        <div className="grid gap-4 lg:grid-cols-2">
          <Field label="Eyebrow">
            <Input value={data.services.eyebrow} onChange={(e) => setData({ ...data, services: { ...data.services, eyebrow: e.target.value } })} />
          </Field>
          <Field label="Featured count">
            <Input
              type="number"
              min={1}
              value={data.services.featuredCount}
              onChange={(e) => setData({ ...data, services: { ...data.services, featuredCount: Number(e.target.value) || 1 } })}
            />
          </Field>
          <Field label="Title">
            <Input value={data.services.title} onChange={(e) => setData({ ...data, services: { ...data.services, title: e.target.value } })} />
          </Field>
          <Field label="Subtitle">
            <Input value={data.services.subtitle} onChange={(e) => setData({ ...data, services: { ...data.services, subtitle: e.target.value } })} />
          </Field>
        </div>
        <LinkFields labelPrefix="CTA" value={data.services.cta} onChange={(cta) => setData({ ...data, services: { ...data.services, cta } })} />
      </Section>

      <Section title="About teaser">
        <div className="grid gap-4 lg:grid-cols-2">
          <Field label="Eyebrow">
            <Input value={data.about.eyebrow} onChange={(e) => setData({ ...data, about: { ...data.about, eyebrow: e.target.value } })} />
          </Field>
          <Field label="Title">
            <Input value={data.about.title} onChange={(e) => setData({ ...data, about: { ...data.about, title: e.target.value } })} />
          </Field>
        </div>
        <Field label="Description">
          <Textarea value={data.about.description} onChange={(e) => setData({ ...data, about: { ...data.about, description: e.target.value } })} rows={4} />
        </Field>
        <StringList label="Points" items={data.about.points} onChange={(points) => setData({ ...data, about: { ...data.about, points } })} />
        <div className="grid gap-4 lg:grid-cols-2">
          <ImageField
            label="Primary image"
            value={data.about.images.primary}
            folder="pages"
            onChange={(primary) => setData({ ...data, about: { ...data.about, images: { ...data.about.images, primary } } })}
          />
          <ImageField
            label="Secondary image"
            value={data.about.images.secondary}
            folder="pages"
            onChange={(secondary) => setData({ ...data, about: { ...data.about, images: { ...data.about.images, secondary } } })}
          />
        </div>
        <LinkFields labelPrefix="CTA" value={data.about.cta} onChange={(cta) => setData({ ...data, about: { ...data.about, cta } })} />
      </Section>

      <Section title="Projects">
        <div className="grid gap-4 lg:grid-cols-2">
          <Field label="Eyebrow">
            <Input value={data.projects.eyebrow} onChange={(e) => setData({ ...data, projects: { ...data.projects, eyebrow: e.target.value } })} />
          </Field>
          <Field label="Highlight">
            <Input value={data.projects.highlight} onChange={(e) => setData({ ...data, projects: { ...data.projects, highlight: e.target.value } })} />
          </Field>
          <Field label="Title">
            <Input value={data.projects.title} onChange={(e) => setData({ ...data, projects: { ...data.projects, title: e.target.value } })} />
          </Field>
          <Field label="Description">
            <Textarea value={data.projects.description} onChange={(e) => setData({ ...data, projects: { ...data.projects, description: e.target.value } })} rows={3} />
          </Field>
        </div>
        <ImageField label="Projects image" value={data.projects.image} folder="pages" onChange={(image) => setData({ ...data, projects: { ...data.projects, image } })} />
        <LinkFields labelPrefix="CTA" value={data.projects.cta} onChange={(cta) => setData({ ...data, projects: { ...data.projects, cta } })} />
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-navy-900">Stats</p>
            <Button
              type="button"
              size="sm"
              variant="secondary"
              onClick={() =>
                setData({
                  ...data,
                  projects: { ...data.projects, stats: [...data.projects.stats, { icon: "trophy", value: 0, suffix: "+", label: "" }] },
                })
              }
            >
              <Plus className="size-3.5" /> Add
            </Button>
          </div>
          {data.projects.stats.map((s, i) => (
            <div key={i} className="grid gap-2 rounded-xl border border-navy-900/8 p-3 sm:grid-cols-[140px_1fr_100px_100px_auto]">
              <Select
                value={s.icon}
                onChange={(e) =>
                  setData({
                    ...data,
                    projects: {
                      ...data.projects,
                      stats: data.projects.stats.map((x, idx) => (idx === i ? { ...x, icon: e.target.value as IconName } : x)),
                    },
                  })
                }
              >
                {ICONS.map((icon) => (
                  <option key={icon} value={icon}>
                    {icon}
                  </option>
                ))}
              </Select>
              <Input
                placeholder="Label"
                value={s.label}
                onChange={(e) =>
                  setData({
                    ...data,
                    projects: {
                      ...data.projects,
                      stats: data.projects.stats.map((x, idx) => (idx === i ? { ...x, label: e.target.value } : x)),
                    },
                  })
                }
              />
              <Input
                type="number"
                value={s.value}
                onChange={(e) =>
                  setData({
                    ...data,
                    projects: {
                      ...data.projects,
                      stats: data.projects.stats.map((x, idx) => (idx === i ? { ...x, value: Number(e.target.value) || 0 } : x)),
                    },
                  })
                }
              />
              <Input
                placeholder="Suffix"
                value={s.suffix}
                onChange={(e) =>
                  setData({
                    ...data,
                    projects: {
                      ...data.projects,
                      stats: data.projects.stats.map((x, idx) => (idx === i ? { ...x, suffix: e.target.value } : x)),
                    },
                  })
                }
              />
              <button
                type="button"
                className="text-red-600"
                onClick={() => setData({ ...data, projects: { ...data.projects, stats: data.projects.stats.filter((_, idx) => idx !== i) } })}
              >
                <Trash2 className="size-4" />
              </button>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Bottom CTA">
        <Field label="Title">
          <Input value={data.cta.title} onChange={(e) => setData({ ...data, cta: { ...data.cta, title: e.target.value } })} />
        </Field>
        <Field label="Description">
          <Textarea value={data.cta.description} onChange={(e) => setData({ ...data, cta: { ...data.cta, description: e.target.value } })} rows={2} />
        </Field>
        <LinkFields labelPrefix="Button" value={data.cta.button} onChange={(button) => setData({ ...data, cta: { ...data.cta, button } })} />
      </Section>

      <SaveBar saved={saved} />
    </form>
  );
}

function ContactForm({ initial, action }: { initial: ContactContent; action: (fd: FormData) => Promise<void> }) {
  const [data, setData] = useState(initial);
  const { saved, onSubmit } = useSaveAction(action, () => data);

  return (
    <form onSubmit={onSubmit} className="space-y-6">
      <Section title="Hero">
        <Field label="Title">
          <Input value={data.hero.title} onChange={(e) => setData({ ...data, hero: { ...data.hero, title: e.target.value } })} />
        </Field>
        <Field label="Subtitle">
          <Textarea value={data.hero.subtitle} onChange={(e) => setData({ ...data, hero: { ...data.hero, subtitle: e.target.value } })} rows={2} />
        </Field>
        <ImageField label="Hero image" value={data.hero.image} folder="pages" onChange={(image) => setData({ ...data, hero: { ...data.hero, image } })} />
      </Section>
      <Section title="Help panel">
        <div className="grid gap-4 lg:grid-cols-2">
          <Field label="Eyebrow">
            <Input value={data.help.eyebrow} onChange={(e) => setData({ ...data, help: { ...data.help, eyebrow: e.target.value } })} />
          </Field>
          <Field label="Title">
            <Input value={data.help.title} onChange={(e) => setData({ ...data, help: { ...data.help, title: e.target.value } })} />
          </Field>
        </div>
        <Field label="Intro">
          <Textarea value={data.help.intro} onChange={(e) => setData({ ...data, help: { ...data.help, intro: e.target.value } })} rows={3} />
        </Field>
      </Section>
      <Section title="Form labels">
        <div className="grid gap-4 lg:grid-cols-2">
          <Field label="Eyebrow">
            <Input value={data.form.eyebrow} onChange={(e) => setData({ ...data, form: { ...data.form, eyebrow: e.target.value } })} />
          </Field>
          <Field label="Title">
            <Input value={data.form.title} onChange={(e) => setData({ ...data, form: { ...data.form, title: e.target.value } })} />
          </Field>
          <Field label="Subtitle">
            <Input value={data.form.subtitle} onChange={(e) => setData({ ...data, form: { ...data.form, subtitle: e.target.value } })} />
          </Field>
          <Field label="Submit button">
            <Input value={data.form.submitLabel} onChange={(e) => setData({ ...data, form: { ...data.form, submitLabel: e.target.value } })} />
          </Field>
        </div>
        <Field label="Success message">
          <Textarea value={data.form.successMessage} onChange={(e) => setData({ ...data, form: { ...data.form, successMessage: e.target.value } })} rows={2} />
        </Field>
      </Section>
      <Section title="Map">
        <Field label="Card title">
          <Input value={data.map.title} onChange={(e) => setData({ ...data, map: { ...data.map, title: e.target.value } })} />
        </Field>
        <Field label="Embed URL">
          <Input value={data.map.embedUrl} onChange={(e) => setData({ ...data, map: { ...data.map, embedUrl: e.target.value } })} />
        </Field>
        <Field label="Directions URL">
          <Input value={data.map.directionsUrl} onChange={(e) => setData({ ...data, map: { ...data.map, directionsUrl: e.target.value } })} />
        </Field>
      </Section>
      <SaveBar saved={saved} />
    </form>
  );
}

function ServicesPageForm({ initial, action }: { initial: ServicesPageContent; action: (fd: FormData) => Promise<void> }) {
  const [data, setData] = useState(initial);
  const { saved, onSubmit } = useSaveAction(action, () => data);

  return (
    <form onSubmit={onSubmit} className="space-y-6">
      <Section title="Hero">
        <Field label="Title">
          <Input value={data.hero.title} onChange={(e) => setData({ ...data, hero: { ...data.hero, title: e.target.value } })} />
        </Field>
        <Field label="Subtitle">
          <Textarea value={data.hero.subtitle} onChange={(e) => setData({ ...data, hero: { ...data.hero, subtitle: e.target.value } })} rows={2} />
        </Field>
        <ImageField label="Hero image" value={data.hero.image} folder="pages" onChange={(image) => setData({ ...data, hero: { ...data.hero, image } })} />
      </Section>
      <Section title="Intro">
        <div className="grid gap-4 lg:grid-cols-2">
          <Field label="Eyebrow">
            <Input value={data.intro.eyebrow} onChange={(e) => setData({ ...data, intro: { ...data.intro, eyebrow: e.target.value } })} />
          </Field>
          <Field label="Title">
            <Input value={data.intro.title} onChange={(e) => setData({ ...data, intro: { ...data.intro, title: e.target.value } })} />
          </Field>
        </div>
        <Field label="Subtitle">
          <Textarea value={data.intro.subtitle} onChange={(e) => setData({ ...data, intro: { ...data.intro, subtitle: e.target.value } })} rows={2} />
        </Field>
      </Section>
      <Section title="Process">
        <div className="grid gap-4 lg:grid-cols-2">
          <Field label="Eyebrow">
            <Input value={data.process.eyebrow} onChange={(e) => setData({ ...data, process: { ...data.process, eyebrow: e.target.value } })} />
          </Field>
          <Field label="Title">
            <Input value={data.process.title} onChange={(e) => setData({ ...data, process: { ...data.process, title: e.target.value } })} />
          </Field>
        </div>
        <Field label="Description">
          <Textarea value={data.process.description} onChange={(e) => setData({ ...data, process: { ...data.process, description: e.target.value } })} rows={2} />
        </Field>
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-navy-900">Steps</p>
            <Button
              type="button"
              size="sm"
              variant="secondary"
              onClick={() =>
                setData({
                  ...data,
                  process: { ...data.process, steps: [...data.process.steps, { icon: "clipboard", title: "", description: "" }] },
                })
              }
            >
              <Plus className="size-3.5" /> Add step
            </Button>
          </div>
          {data.process.steps.map((step, i) => (
            <div key={i} className="grid gap-2 rounded-xl border border-navy-900/8 p-3">
              <div className="flex justify-between gap-2">
                <Select
                  value={step.icon}
                  onChange={(e) =>
                    setData({
                      ...data,
                      process: {
                        ...data.process,
                        steps: data.process.steps.map((x, idx) => (idx === i ? { ...x, icon: e.target.value as IconName } : x)),
                      },
                    })
                  }
                >
                  {ICONS.map((icon) => (
                    <option key={icon} value={icon}>
                      {icon}
                    </option>
                  ))}
                </Select>
                <button
                  type="button"
                  className="text-red-600"
                  onClick={() => setData({ ...data, process: { ...data.process, steps: data.process.steps.filter((_, idx) => idx !== i) } })}
                >
                  <Trash2 className="size-4" />
                </button>
              </div>
              <Input
                placeholder="Title"
                value={step.title}
                onChange={(e) =>
                  setData({
                    ...data,
                    process: {
                      ...data.process,
                      steps: data.process.steps.map((x, idx) => (idx === i ? { ...x, title: e.target.value } : x)),
                    },
                  })
                }
              />
              <Textarea
                placeholder="Description"
                rows={2}
                value={step.description}
                onChange={(e) =>
                  setData({
                    ...data,
                    process: {
                      ...data.process,
                      steps: data.process.steps.map((x, idx) => (idx === i ? { ...x, description: e.target.value } : x)),
                    },
                  })
                }
              />
            </div>
          ))}
        </div>
      </Section>
      <Section title="Custom CTA card">
        <Field label="Title">
          <Input value={data.customCta.title} onChange={(e) => setData({ ...data, customCta: { ...data.customCta, title: e.target.value } })} />
        </Field>
        <Field label="Description">
          <Textarea value={data.customCta.description} onChange={(e) => setData({ ...data, customCta: { ...data.customCta, description: e.target.value } })} rows={2} />
        </Field>
        <LinkFields labelPrefix="Button" value={data.customCta.button} onChange={(button) => setData({ ...data, customCta: { ...data.customCta, button } })} />
      </Section>
      <SaveBar saved={saved} />
    </form>
  );
}

function AboutForm({ initial, action }: { initial: AboutContent; action: (fd: FormData) => Promise<void> }) {
  const [data, setData] = useState(initial);
  const { saved, onSubmit } = useSaveAction(action, () => data);

  return (
    <form onSubmit={onSubmit} className="space-y-6">
      <Section title="Hero">
        <Field label="Title">
          <Input value={data.hero.title} onChange={(e) => setData({ ...data, hero: { ...data.hero, title: e.target.value } })} />
        </Field>
        <Field label="Subtitle">
          <Textarea value={data.hero.subtitle} onChange={(e) => setData({ ...data, hero: { ...data.hero, subtitle: e.target.value } })} rows={2} />
        </Field>
        <ImageField label="Hero image" value={data.hero.image} folder="pages" onChange={(image) => setData({ ...data, hero: { ...data.hero, image } })} />
      </Section>

      <Section title="History">
        <div className="grid gap-4 lg:grid-cols-2">
          <Field label="Eyebrow">
            <Input value={data.history.eyebrow} onChange={(e) => setData({ ...data, history: { ...data.history, eyebrow: e.target.value } })} />
          </Field>
          <Field label="Since">
            <Input value={data.history.since} onChange={(e) => setData({ ...data, history: { ...data.history, since: e.target.value } })} />
          </Field>
          <Field label="Title">
            <Input value={data.history.title} onChange={(e) => setData({ ...data, history: { ...data.history, title: e.target.value } })} />
          </Field>
        </div>
        <StringList
          label="Paragraphs"
          items={data.history.paragraphs}
          onChange={(paragraphs) => setData({ ...data, history: { ...data.history, paragraphs } })}
          placeholder="Paragraph text"
        />
        <div className="grid gap-4 lg:grid-cols-2">
          <ImageField
            label="Primary image"
            value={data.history.images.primary}
            folder="pages"
            onChange={(primary) => setData({ ...data, history: { ...data.history, images: { ...data.history.images, primary } } })}
          />
          <ImageField
            label="Secondary image"
            value={data.history.images.secondary}
            folder="pages"
            onChange={(secondary) => setData({ ...data, history: { ...data.history, images: { ...data.history.images, secondary } } })}
          />
        </div>
      </Section>

      <Section title="Stats">
        <div className="space-y-3">
          <div className="flex justify-end">
            <Button
              type="button"
              size="sm"
              variant="secondary"
              onClick={() => setData({ ...data, stats: [...data.stats, { icon: "award", value: 0, suffix: "", label: "" }] })}
            >
              <Plus className="size-3.5" /> Add stat
            </Button>
          </div>
          {data.stats.map((s, i) => (
            <div key={i} className="grid gap-2 rounded-xl border border-navy-900/8 p-3 sm:grid-cols-[140px_1fr_100px_80px_auto]">
              <Select
                value={s.icon}
                onChange={(e) => setData({ ...data, stats: data.stats.map((x, idx) => (idx === i ? { ...x, icon: e.target.value as IconName } : x)) })}
              >
                {ICONS.map((icon) => (
                  <option key={icon} value={icon}>
                    {icon}
                  </option>
                ))}
              </Select>
              <Input placeholder="Label" value={s.label} onChange={(e) => setData({ ...data, stats: data.stats.map((x, idx) => (idx === i ? { ...x, label: e.target.value } : x)) })} />
              <Input type="number" value={s.value} onChange={(e) => setData({ ...data, stats: data.stats.map((x, idx) => (idx === i ? { ...x, value: Number(e.target.value) || 0 } : x)) })} />
              <Input placeholder="%" value={s.suffix} onChange={(e) => setData({ ...data, stats: data.stats.map((x, idx) => (idx === i ? { ...x, suffix: e.target.value } : x)) })} />
              <button type="button" className="text-red-600" onClick={() => setData({ ...data, stats: data.stats.filter((_, idx) => idx !== i) })}>
                <Trash2 className="size-4" />
              </button>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Director">
        <div className="grid gap-4 lg:grid-cols-2">
          <Field label="Eyebrow">
            <Input value={data.director.eyebrow} onChange={(e) => setData({ ...data, director: { ...data.director, eyebrow: e.target.value } })} />
          </Field>
          <Field label="Title">
            <Input value={data.director.title} onChange={(e) => setData({ ...data, director: { ...data.director, title: e.target.value } })} />
          </Field>
          <Field label="Name">
            <Input value={data.director.name} onChange={(e) => setData({ ...data, director: { ...data.director, name: e.target.value } })} />
          </Field>
          <Field label="Role">
            <Input value={data.director.role} onChange={(e) => setData({ ...data, director: { ...data.director, role: e.target.value } })} />
          </Field>
        </div>
        <Field label="Greeting">
          <Input value={data.director.greeting} onChange={(e) => setData({ ...data, director: { ...data.director, greeting: e.target.value } })} />
        </Field>
        <Field label="Quote">
          <Textarea value={data.director.quote} onChange={(e) => setData({ ...data, director: { ...data.director, quote: e.target.value } })} rows={2} />
        </Field>
        <StringList
          label="Paragraphs"
          items={data.director.paragraphs}
          onChange={(paragraphs) => setData({ ...data, director: { ...data.director, paragraphs } })}
        />
      </Section>

      <Section title="Vision & mission">
        <div className="grid gap-4 lg:grid-cols-2">
          <Field label="Eyebrow">
            <Input value={data.vision.eyebrow} onChange={(e) => setData({ ...data, vision: { ...data.vision, eyebrow: e.target.value } })} />
          </Field>
          <Field label="Title">
            <Input value={data.vision.title} onChange={(e) => setData({ ...data, vision: { ...data.vision, title: e.target.value } })} />
          </Field>
          <Field label="Mission heading">
            <Input value={data.vision.missionTitle} onChange={(e) => setData({ ...data, vision: { ...data.vision, missionTitle: e.target.value } })} />
          </Field>
        </div>
        <Field label="Vision statement">
          <Textarea value={data.vision.statement} onChange={(e) => setData({ ...data, vision: { ...data.vision, statement: e.target.value } })} rows={3} />
        </Field>
        <StringList label="Mission points" items={data.vision.mission} onChange={(mission) => setData({ ...data, vision: { ...data.vision, mission } })} />
      </Section>

      <Section title="Expertise">
        <div className="grid gap-4 lg:grid-cols-2">
          <Field label="Eyebrow">
            <Input value={data.expertise.eyebrow} onChange={(e) => setData({ ...data, expertise: { ...data.expertise, eyebrow: e.target.value } })} />
          </Field>
          <Field label="Title">
            <Input value={data.expertise.title} onChange={(e) => setData({ ...data, expertise: { ...data.expertise, title: e.target.value } })} />
          </Field>
          <Field label="Applications heading">
            <Input
              value={data.expertise.applicationsTitle}
              onChange={(e) => setData({ ...data, expertise: { ...data.expertise, applicationsTitle: e.target.value } })}
            />
          </Field>
        </div>
        <StringList
          label="Paragraphs"
          items={data.expertise.paragraphs}
          onChange={(paragraphs) => setData({ ...data, expertise: { ...data.expertise, paragraphs } })}
        />
        <StringList
          label="Processes"
          items={data.expertise.processes}
          onChange={(processes) => setData({ ...data, expertise: { ...data.expertise, processes } })}
        />
        <StringList
          label="Applications"
          items={data.expertise.applications}
          onChange={(applications) => setData({ ...data, expertise: { ...data.expertise, applications } })}
        />
        <ImageField
          label="Expertise image"
          value={data.expertise.image}
          folder="pages"
          onChange={(image) => setData({ ...data, expertise: { ...data.expertise, image } })}
        />
      </Section>

      <Section title="Team">
        <div className="grid gap-4 lg:grid-cols-2">
          <Field label="Eyebrow">
            <Input value={data.team.eyebrow} onChange={(e) => setData({ ...data, team: { ...data.team, eyebrow: e.target.value } })} />
          </Field>
          <Field label="Title">
            <Input value={data.team.title} onChange={(e) => setData({ ...data, team: { ...data.team, title: e.target.value } })} />
          </Field>
        </div>
        <Field label="Subtitle">
          <Input value={data.team.subtitle} onChange={(e) => setData({ ...data, team: { ...data.team, subtitle: e.target.value } })} />
        </Field>
        <div className="space-y-3">
          <div className="flex justify-end">
            <Button type="button" size="sm" variant="secondary" onClick={() => setData({ ...data, team: { ...data.team, members: [...data.team.members, { name: "", role: "" }] } })}>
              <Plus className="size-3.5" /> Add member
            </Button>
          </div>
          {data.team.members.map((m, i) => (
            <div key={i} className="grid gap-3 rounded-xl border border-navy-900/8 p-4 lg:grid-cols-[1fr_1fr_auto]">
              <Input
                placeholder="Name"
                value={m.name}
                onChange={(e) =>
                  setData({
                    ...data,
                    team: { ...data.team, members: data.team.members.map((x, idx) => (idx === i ? { ...x, name: e.target.value } : x)) },
                  })
                }
              />
              <Input
                placeholder="Role"
                value={m.role}
                onChange={(e) =>
                  setData({
                    ...data,
                    team: { ...data.team, members: data.team.members.map((x, idx) => (idx === i ? { ...x, role: e.target.value } : x)) },
                  })
                }
              />
              <button
                type="button"
                className="text-red-600"
                onClick={() => setData({ ...data, team: { ...data.team, members: data.team.members.filter((_, idx) => idx !== i) } })}
              >
                <Trash2 className="size-4" />
              </button>
              <div className="lg:col-span-3">
                <ImageField
                  label="Photo (optional)"
                  value={m.photo ?? ""}
                  folder="pages"
                  onChange={(photo) =>
                    setData({
                      ...data,
                      team: {
                        ...data.team,
                        members: data.team.members.map((x, idx) => (idx === i ? { ...x, photo: photo || undefined } : x)),
                      },
                    })
                  }
                />
              </div>
            </div>
          ))}
        </div>
      </Section>

      <SaveBar saved={saved} />
    </form>
  );
}

export function PageContentEditor({
  pageKey,
  initialJson,
  action,
}: {
  pageKey: PageKey;
  initialJson: string;
  action: (formData: FormData) => Promise<void>;
}) {
  const data = JSON.parse(initialJson) as HomeContent | AboutContent | ContactContent | ServicesPageContent;

  if (pageKey === "home") return <HomeForm initial={data as HomeContent} action={action} />;
  if (pageKey === "about") return <AboutForm initial={data as AboutContent} action={action} />;
  if (pageKey === "contact") return <ContactForm initial={data as ContactContent} action={action} />;
  return <ServicesPageForm initial={data as ServicesPageContent} action={action} />;
}
