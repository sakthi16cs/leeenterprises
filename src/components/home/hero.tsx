import { ArrowRight, Play } from "lucide-react";
import type { HomeContent } from "@/content/types";
import { Icon } from "@/components/ui/icon";
import { Reveal, WordReveal } from "@/components/motion/reveal";
import { HeroMedia } from "./hero-media";

export function Hero({ hero }: { hero: HomeContent["hero"] }) {
  const titleWords = hero.title.split(" ").length;

  return (
    <section id="top" className="relative isolate overflow-hidden bg-navy-900 text-white">
      <div
        aria-hidden
        className="absolute inset-0 -z-20 bg-[radial-gradient(ellipse_at_15%_35%,#173b7a_0%,#0a1f47_45%,#061430_100%)]"
      />
      <div
        aria-hidden
        className="bg-diagonal absolute inset-y-0 left-0 -z-20 w-1/2 text-white/[0.03]"
      />
      <div
        aria-hidden
        className="bg-dots absolute bottom-24 left-0 -z-10 h-48 w-80 text-white/25 [mask-image:linear-gradient(to_right,black,transparent)]"
      />

      <HeroMedia src={hero.image} alt="" />

      <div className="relative mx-auto max-w-7xl px-5 pb-36 pt-32 sm:pb-40 lg:pb-36 lg:pt-36">
        <div className="max-w-xl lg:max-w-[48%]">
          <Reveal y={16}>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/5 px-3 py-1.5 text-xs font-medium backdrop-blur">
              <span className="relative flex size-2.5">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-brand-400 opacity-75" />
                <span className="relative inline-flex size-2.5 rounded-full bg-brand-500" />
              </span>
              {hero.eyebrow}
            </span>
          </Reveal>

          <h1 className="mt-5 font-display text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl lg:text-[3.25rem]">
            <WordReveal text={hero.title} delay={0.2} />
            <span className="relative inline-block">
              <WordReveal
                text={hero.highlight}
                delay={0.2 + titleWords * 0.08}
                className="italic text-brand-500"
              />
              <svg
                viewBox="0 0 200 16"
                className="absolute -bottom-2 left-0 w-full text-brand-500"
                fill="none"
                aria-hidden
              >
                <path d="M2 12C60 2 140 2 198 8" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
              </svg>
            </span>
          </h1>

          <Reveal delay={0.7}>
            <p className="mt-5 max-w-md text-base leading-relaxed text-white/80 sm:text-lg">
              {hero.description}
            </p>
          </Reveal>

          <Reveal delay={0.85} className="mt-7 flex flex-wrap items-center gap-6">
            <a
              href={hero.primaryCta.href}
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand-500 to-brand-400 px-7 py-3.5 text-sm font-semibold shadow-xl shadow-brand-500/30 transition hover:-translate-y-0.5 hover:shadow-brand-500/50"
            >
              {hero.primaryCta.label}
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a href={hero.secondaryCta.href} className="group inline-flex items-center gap-3 text-sm font-semibold">
              <span className="relative grid size-12 place-items-center rounded-full border-2 border-white/80 transition group-hover:border-brand-500 group-hover:bg-brand-500">
                <span className="absolute inset-0 animate-ping rounded-full border border-white/30" />
                <Play className="size-4 fill-current" />
              </span>
              {hero.secondaryCta.label}
            </a>
          </Reveal>
        </div>

        <Reveal
          delay={1.1}
          className="mt-10 lg:absolute lg:bottom-20 lg:right-5 lg:mt-0"
        >
          <ul className="grid gap-4 rounded-2xl bg-white/95 p-5 text-navy-900 shadow-2xl shadow-navy-950/40 backdrop-blur sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-navy-900/10">
            {hero.highlights.map((h) => (
              <li key={h.title} className="flex items-center gap-3 sm:px-5">
                <Icon name={h.icon} className="size-7 shrink-0 text-navy-800" />
                <span className="leading-tight">
                  <span className="block font-display text-sm font-bold">{h.title}</span>
                  <span className="text-xs text-navy-900/60">{h.subtitle}</span>
                </span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>

      <svg
        aria-hidden
        viewBox="0 0 1440 140"
        preserveAspectRatio="none"
        className="absolute inset-x-0 bottom-0 h-16 w-full sm:h-24 lg:h-28"
      >
        <path
          d="M0 70C260 0 560 10 820 70C1040 120 1260 120 1440 60"
          fill="none"
          stroke="var(--color-brand-500)"
          strokeWidth="3"
          vectorEffect="non-scaling-stroke"
        />
        <path
          d="M0 90C260 20 560 30 820 90C1040 140 1260 140 1440 80V140H0Z"
          fill="var(--color-mist)"
        />
      </svg>
    </section>
  );
}
