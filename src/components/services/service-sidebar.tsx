import Link from "next/link";
import { ArrowRight, Mail, Phone } from "lucide-react";
import type { Company, Service } from "@/content/types";
import { Icon } from "@/components/ui/icon";

export function ServiceSidebar({
  services,
  activeSlug,
  company,
}: {
  services: Service[];
  activeSlug: string;
  company: Company;
}) {
  return (
    <aside className="space-y-6 self-start lg:sticky lg:top-28">
      <nav aria-label="All services" className="rounded-2xl bg-mist p-3 ring-1 ring-navy-900/5">
        <p className="px-4 pb-2 pt-3 font-display text-sm font-semibold uppercase tracking-[0.15em] text-navy-900/60">
          All Services
        </p>
        {services.map((s) => {
          const active = s.slug === activeSlug;
          return (
            <Link
              key={s.slug}
              href={`/services/${s.slug}`}
              aria-current={active ? "page" : undefined}
              className={`group flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
                active
                  ? "bg-navy-900 text-white shadow-lg shadow-navy-900/20"
                  : "text-navy-900 hover:bg-white hover:shadow-sm"
              }`}
            >
              <Icon name={s.icon} className={`size-4 ${active ? "text-brand-400" : "text-brand-500"}`} />
              <span className="flex-1">{s.title}</span>
              <ArrowRight
                className={`size-4 transition-transform group-hover:translate-x-1 ${active ? "text-brand-400" : "text-navy-900/30"}`}
              />
            </Link>
          );
        })}
      </nav>

      <div className="relative overflow-hidden rounded-2xl bg-navy-900 p-7 text-white shadow-2xl shadow-navy-950/25">
        <div aria-hidden className="bg-diagonal absolute inset-0 text-white/[0.04]" />
        <div aria-hidden className="absolute -right-12 -top-12 size-40 rounded-full bg-brand-500/30 blur-2xl" />
        <h3 className="relative font-display text-xl font-semibold">Need help with your project?</h3>
        <p className="relative mt-2 text-sm text-white/70">Talk to our FRP experts for a free consultation.</p>
        <div className="relative mt-6 space-y-3 text-sm">
          {company.phones.map((p) => (
            <a key={p} href={`tel:${p.replace(/\s/g, "")}`} className="flex items-center gap-3 transition-colors hover:text-brand-400">
              <span className="grid size-9 place-items-center rounded-full bg-brand-500">
                <Phone className="size-4" aria-hidden />
              </span>
              {p}
            </a>
          ))}
          <a href={`mailto:${company.emails[0]}`} className="flex items-center gap-3 break-all transition-colors hover:text-brand-400">
            <span className="grid size-9 shrink-0 place-items-center rounded-full bg-white/10">
              <Mail className="size-4" aria-hidden />
            </span>
            {company.emails[0]}
          </a>
        </div>
      </div>
    </aside>
  );
}
