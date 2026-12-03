import { ChevronRight, Clock, Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import type { SiteSettings } from "@/content/types";
import { SocialIcon } from "@/components/ui/icon";
import { Logo } from "./logo";

export function Footer({
  settings,
  services,
}: {
  settings: SiteSettings;
  services: { slug: string; title: string }[];
}) {
  const { company, nav } = settings;
  const links = nav.filter((l, i, arr) => arr.findIndex((x) => x.href === l.href) === i);

  return (
    <footer className="relative overflow-hidden bg-navy-950 text-white/70">
      <div aria-hidden className="bg-dots absolute -right-10 top-0 h-full w-72 text-white/[0.06]" />
      <div aria-hidden className="bg-diagonal absolute inset-y-0 left-0 w-1/3 text-white/[0.02]" />
      <div aria-hidden className="h-1 bg-gradient-to-r from-brand-600 via-brand-400 to-brand-600" />

      <div className="relative mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_1fr_1.3fr] lg:gap-10">
        <div>
          <Logo tone="light" />
          <h2 className="mt-8 font-display text-sm font-semibold uppercase tracking-[0.15em] text-white">About Us</h2>
          <p className="mt-4 text-sm leading-relaxed">{company.about}</p>
          <div className="mt-6 flex items-center gap-3">
            {company.socials.map((s) => (
              <a
                key={s.platform}
                href={s.href}
                aria-label={s.platform}
                className="grid size-9 place-items-center rounded-full bg-white/10 text-white transition hover:-translate-y-0.5 hover:bg-brand-500"
              >
                <SocialIcon platform={s.platform} className="size-4" />
              </a>
            ))}
          </div>
        </div>

        <FooterColumn title="Quick Links">
          {links.map((l) => (
            <FooterLink key={l.label} href={l.href} label={l.label} />
          ))}
        </FooterColumn>

        <FooterColumn title="Our Services">
          {services.map((s) => (
            <FooterLink key={s.slug} href={`/services/${s.slug}`} label={s.title} />
          ))}
        </FooterColumn>

        <FooterColumn title="Contact Info">
          <li className="flex gap-3">
            <MapPin className="mt-0.5 size-4 shrink-0 text-brand-500" aria-hidden />
            <span>{company.address}</span>
          </li>
          <li className="flex gap-3">
            <Phone className="mt-0.5 size-4 shrink-0 text-brand-500" aria-hidden />
            <span className="flex flex-col gap-1">
              {company.phones.map((p) => (
                <a key={p} href={`tel:${p.replace(/\s/g, "")}`} className="transition-colors hover:text-brand-400">
                  {p}
                </a>
              ))}
            </span>
          </li>
          <li className="flex gap-3">
            <Mail className="mt-0.5 size-4 shrink-0 text-brand-500" aria-hidden />
            <span className="flex min-w-0 flex-col gap-1">
              {company.emails.map((e) => (
                <a key={e} href={`mailto:${e}`} className="break-all transition-colors hover:text-brand-400">
                  {e}
                </a>
              ))}
            </span>
          </li>
          <li className="flex gap-3">
            <Clock className="mt-0.5 size-4 shrink-0 text-brand-500" aria-hidden />
            <span>{company.hours}</span>
          </li>
        </FooterColumn>
      </div>

      <div className="relative border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-6 text-xs text-white/50 md:flex-row md:items-center md:justify-between">
          <p>&copy; {company.name}. All rights reserved.</p>
          <p>{company.tagline}</p>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="font-display text-sm font-semibold uppercase tracking-[0.15em] text-white">{title}</h2>
      <span aria-hidden className="mt-3 block h-0.5 w-10 bg-brand-500" />
      <ul className="mt-6 space-y-3.5 text-sm">{children}</ul>
    </div>
  );
}

function FooterLink({ href, label }: { href: string; label: string }) {
  return (
    <li>
      <Link href={href} className="group inline-flex items-center gap-1.5 transition-colors hover:text-brand-400">
        <ChevronRight className="size-3.5 text-brand-500 transition-transform group-hover:translate-x-0.5" aria-hidden />
        {label}
      </Link>
    </li>
  );
}
