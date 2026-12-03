import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CtaBand } from "@/components/home/cta-band";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal";
import { Process } from "@/components/services/process";
import { ServiceCard } from "@/components/services/service-card";
import { PageHero } from "@/components/site/page-hero";
import { Eyebrow } from "@/components/ui/eyebrow";
import { getHomeContent, getServices, getServicesPage } from "@/lib/content";

export const metadata: Metadata = {
  title: "Our Services | Lee Enterprises - FRP Solutions, Chennai",
  description:
    "FRP maintenance, laying, coating, job works, custom manufacturing, fabrication and supplies from Lee Enterprises, Chennai.",
};

export default async function ServicesPage() {
  const [page, services, home] = await Promise.all([getServicesPage(), getServices(), getHomeContent()]);

  return (
    <main>
      <PageHero title={page.hero.title} subtitle={page.hero.subtitle} image={page.hero.image} />

      <section className="relative overflow-hidden bg-white py-24">
        <div aria-hidden className="bg-dots absolute -left-6 top-24 h-56 w-40 text-navy-900/10" />
        <div aria-hidden className="bg-dots absolute -right-6 bottom-16 h-56 w-40 text-brand-500/20" />

        <div className="relative mx-auto max-w-7xl px-5">
          <Reveal className="mx-auto max-w-2xl text-center">
            <Eyebrow align="center">{page.intro.eyebrow}</Eyebrow>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">
              {page.intro.title}
            </h2>
            <p className="mt-3 text-navy-900/65">{page.intro.subtitle}</p>
          </Reveal>

          <Stagger className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <StaggerItem key={s.slug}>
                <ServiceCard service={s} showSummary />
              </StaggerItem>
            ))}
            <StaggerItem className="sm:col-span-2 lg:col-span-2">
              <div className="relative flex h-full min-h-64 flex-col justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-brand-600 via-brand-500 to-brand-400 p-8 text-white shadow-xl shadow-brand-500/30 sm:p-10">
                <div aria-hidden className="bg-diagonal absolute inset-0 text-white/10" />
                <div aria-hidden className="bg-dots absolute -right-4 -top-4 h-32 w-40 text-white/30" />
                <h3 className="relative font-display text-2xl font-bold sm:text-3xl">{page.customCta.title}</h3>
                <p className="relative mt-3 max-w-md text-white/90">{page.customCta.description}</p>
                <Link
                  href={page.customCta.button.href}
                  className="group relative mt-7 inline-flex w-fit items-center gap-2 rounded-full bg-navy-950 px-7 py-3.5 text-sm font-semibold shadow-xl shadow-navy-950/30 transition hover:-translate-y-0.5 hover:bg-navy-800"
                >
                  {page.customCta.button.label}
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </StaggerItem>
          </Stagger>
        </div>
      </section>

      <Process process={page.process} />
      <CtaBand cta={home.cta} waveFill="var(--color-navy-950)" />
    </main>
  );
}
