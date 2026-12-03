import { ArrowRight, HardHat } from "lucide-react";
import type { HomeContent } from "@/content/types";
import { Reveal } from "@/components/motion/reveal";

const SKYLINE =
  "M0 120V96h20V70h8v26h14V50h6V40h4v10h6v46h18V60h10V30h4V20h4v10h6v30h10v36h16V76h24v20h12V44h6V24h3v20h6v52h20V66h30v30h14V54h8V36h4v18h8v42h20V80h18v16h20V58h6V34h4v24h6v38h22V72h26v48Z";

export function CtaBand({ cta, waveFill = "white" }: { cta: HomeContent["cta"]; waveFill?: string }) {
  return (
    <section id="contact" className="relative isolate scroll-mt-20 overflow-hidden bg-gradient-to-r from-brand-600 via-brand-500 to-brand-400 text-white">
      <svg
        aria-hidden
        viewBox="0 0 1440 60"
        preserveAspectRatio="none"
        className="absolute inset-x-0 top-0 -z-10 h-10 w-full"
      >
        <path d="M0 0H1440V8C1100 50 600 60 0 30Z" fill={waveFill} />
      </svg>
      <div aria-hidden className="bg-diagonal absolute inset-0 -z-10 text-white/[0.06]" />
      <svg
        aria-hidden
        viewBox="0 0 400 120"
        className="absolute bottom-0 right-0 -z-10 h-32 w-auto text-navy-950/15 sm:h-40"
      >
        <path d={SKYLINE} fill="currentColor" />
      </svg>

      <div className="mx-auto flex max-w-7xl flex-col items-start gap-8 px-5 pb-14 pt-20 md:flex-row md:items-center md:justify-between">
        <Reveal x={-30} y={0} className="flex items-center gap-6">
          <HardHat className="hidden size-16 shrink-0 stroke-[1.25] sm:block" aria-hidden />
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">{cta.title}</h2>
            <p className="mt-2 text-white/85">{cta.description}</p>
          </div>
        </Reveal>
        <Reveal x={30} y={0} delay={0.15}>
          <a
            href={cta.button.href}
            className="group inline-flex items-center gap-2 rounded-full bg-navy-950 px-8 py-4 font-semibold shadow-xl shadow-navy-950/30 transition hover:-translate-y-0.5 hover:bg-navy-800"
          >
            {cta.button.label}
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
