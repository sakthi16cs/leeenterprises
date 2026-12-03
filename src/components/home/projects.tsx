import Image from "next/image";
import { ArrowRight } from "lucide-react";
import type { HomeContent } from "@/content/types";
import { Icon } from "@/components/ui/icon";
import { Counter } from "@/components/motion/counter";
import { ClipReveal, Reveal } from "@/components/motion/reveal";
import { Eyebrow } from "@/components/ui/eyebrow";

export function Projects({ projects }: { projects: HomeContent["projects"] }) {
  return (
    <section id="projects" className="scroll-mt-20 bg-white px-5 pb-20">
      <ClipReveal className="relative mx-auto min-h-[420px] max-w-7xl overflow-hidden rounded-[28px] shadow-2xl shadow-navy-950/20">
        <Image
          src={projects.image}
          alt="Industrial refinery at dusk"
          fill
          sizes="(min-width: 1280px) 1280px, 100vw"
          className="object-cover"
        />

        <div
          aria-hidden
          className="absolute inset-y-0 left-0 hidden w-[51%] bg-brand-500 [clip-path:polygon(0_0,100%_0,82%_100%,0_100%)] md:block"
        />
        <div className="relative flex min-h-[420px] w-full flex-col justify-center bg-navy-900/90 px-8 py-14 text-white sm:px-12 md:w-1/2 md:bg-navy-900 md:pr-24 md:[clip-path:polygon(0_0,100%_0,82%_100%,0_100%)]">
          <div aria-hidden className="bg-dots absolute bottom-6 left-6 h-24 w-40 text-white/15" />
          <Reveal className="relative">
            <Eyebrow>{projects.eyebrow}</Eyebrow>
            <h2 className="mt-4 font-display text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
              {projects.title} <span className="text-brand-500">{projects.highlight}</span>
            </h2>
            <p className="mt-4 max-w-sm text-white/75">{projects.description}</p>
            <a
              href={projects.cta.href}
              className="group mt-8 inline-flex items-center gap-2 rounded-full border border-white/70 px-6 py-3 text-sm font-semibold transition hover:border-brand-500 hover:bg-brand-500"
            >
              {projects.cta.label}
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </a>
          </Reveal>
        </div>

        <Reveal
          delay={0.3}
          className="relative mx-6 -mt-10 mb-8 md:absolute md:bottom-auto md:right-10 md:top-1/2 md:m-0 md:-translate-y-1/2"
        >
          <ul className="grid grid-cols-3 divide-x divide-navy-900/10 rounded-2xl bg-white/95 p-5 text-center shadow-2xl backdrop-blur sm:p-6">
            {projects.stats.map((s) => (
              <li key={s.label} className="px-3 sm:px-6">
                <Icon name={s.icon} className="mx-auto size-7 text-brand-500" />
                <Counter
                  value={s.value}
                  suffix={s.suffix}
                  className="mt-2 block font-display text-xl font-bold text-navy-900 sm:text-2xl"
                />
                <span className="text-xs text-navy-900/60">{s.label}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </ClipReveal>
    </section>
  );
}
