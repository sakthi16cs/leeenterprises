"use client";

import { useMemo, useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { Button, Field, Input, Textarea } from "@/components/admin/ui";
import type { SiteSettings } from "@/content/types";

export function SettingsForm({
  action,
  initial,
}: {
  action: (formData: FormData) => Promise<void>;
  initial: SiteSettings;
}) {
  const [nav, setNav] = useState(initial.nav);
  const navJson = useMemo(() => JSON.stringify(nav), [nav]);
  const [saved, setSaved] = useState(false);

  return (
    <form
      action={async (fd) => {
        await action(fd);
        setSaved(true);
        setTimeout(() => setSaved(false), 2500);
      }}
      className="space-y-6"
    >
      <input type="hidden" name="navJson" value={navJson} />

      <div className="grid gap-4 lg:grid-cols-2">
        <Field label="Company name" htmlFor="name">
          <Input id="name" name="name" defaultValue={initial.company.name} required />
        </Field>
        <Field label="Tagline" htmlFor="tagline">
          <Input id="tagline" name="tagline" defaultValue={initial.company.tagline} required />
        </Field>
      </div>

      <Field label="About (footer)" htmlFor="about">
        <Textarea id="about" name="about" defaultValue={initial.company.about} rows={4} />
      </Field>

      <div className="grid gap-4 lg:grid-cols-2">
        <Field label="Phones (one per line)" htmlFor="phones">
          <Textarea id="phones" name="phones" defaultValue={initial.company.phones.join("\n")} rows={3} />
        </Field>
        <Field label="Emails (one per line)" htmlFor="emails">
          <Textarea id="emails" name="emails" defaultValue={initial.company.emails.join("\n")} rows={3} />
        </Field>
        <Field label="Address" htmlFor="address">
          <Textarea id="address" name="address" defaultValue={initial.company.address} rows={3} />
        </Field>
        <Field label="Working hours" htmlFor="hours">
          <Input id="hours" name="hours" defaultValue={initial.company.hours} />
        </Field>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        {initial.company.socials.map((s) => (
          <Field key={s.platform} label={`${s.platform} URL`} htmlFor={`social_${s.platform}`}>
            <Input id={`social_${s.platform}`} name={`social_${s.platform}`} defaultValue={s.href} />
          </Field>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Field label="Quote button label" htmlFor="quoteLabel">
          <Input id="quoteLabel" name="quoteLabel" defaultValue={initial.quoteCta.label} />
        </Field>
        <Field label="Quote button link" htmlFor="quoteHref">
          <Input id="quoteHref" name="quoteHref" defaultValue={initial.quoteCta.href} />
        </Field>
      </div>

      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-lg font-semibold text-navy-900">Navigation</h2>
          <Button type="button" size="sm" variant="secondary" onClick={() => setNav((n) => [...n, { label: "", href: "/" }])}>
            <Plus className="size-3.5" /> Add link
          </Button>
        </div>
        {nav.map((item, i) => (
          <div key={i} className="grid gap-2 sm:grid-cols-[1fr_1fr_auto]">
            <Input
              placeholder="Label"
              value={item.label}
              onChange={(e) => setNav((all) => all.map((x, idx) => (idx === i ? { ...x, label: e.target.value } : x)))}
            />
            <Input
              placeholder="/path"
              value={item.href}
              onChange={(e) => setNav((all) => all.map((x, idx) => (idx === i ? { ...x, href: e.target.value } : x)))}
            />
            <button type="button" className="text-red-600" onClick={() => setNav((all) => all.filter((_, idx) => idx !== i))} aria-label="Remove">
              <Trash2 className="size-4" />
            </button>
          </div>
        ))}
      </section>

      <div className="flex items-center gap-3">
        <Button type="submit">Save settings</Button>
        {saved && <span className="text-sm text-emerald-700">Saved.</span>}
      </div>
    </form>
  );
}
