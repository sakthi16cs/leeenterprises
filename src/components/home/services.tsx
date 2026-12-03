import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { HomeContent, Service } from "@/content/types";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal";
import { ServiceCard } from "@/components/services/service-card";

export function Services({
  section,
  items,
}: {
  section: HomeContent["services"];
  items: Service[];
}) {
  return (
    <section id="services" className="relative scroll-mt-20 overflow-hidden bg-mist pb-24 pt-10">
      <div aria-hidden className="bg-dots absolute -left-6 top-24 h-56 w-40 text-navy-900/10" />
      <div aria-hidden className="bg-dots absolute -right-6 bottom-16 h-56 w-40 text-brand-500/20" />

      <div className="relative mx-auto max-w-7xl px-5">
        <Reveal className="mx-auto max-w-2xl text-center">
          <Eyebrow align="center">{section.eyebrow}</Eyebrow>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">
            {section.title}
          </h2>
          <p className="mt-3 text-navy-900/65">{section.subtitle}</p>
        </Reveal>

        <Stagger className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {items.slice(0, section.featuredCount).map((s) => (
            <StaggerItem key={s.slug}>
              <ServiceCard service={s} />
            </StaggerItem>
          ))}
        </Stagger>

        <Reveal className="mt-12 text-center">
          <Link
            href={section.cta.href}
            className="group inline-flex items-center gap-2 rounded-full border-2 border-navy-900 px-7 py-3 text-sm font-semibold text-navy-900 transition hover:bg-navy-900 hover:text-white"
          >
            {section.cta.label}
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
