import Image from "next/image";
import type { AboutContent } from "@/content/types";
import { Eyebrow } from "@/components/ui/eyebrow";
import { ClipReveal, Reveal } from "@/components/motion/reveal";

export function History({ history }: { history: AboutContent["history"] }) {
  return (
    <section className="relative overflow-hidden bg-white py-24">
      <div aria-hidden className="bg-dots absolute right-0 top-10 h-40 w-64 text-navy-900/10" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-5 lg:grid-cols-2">
        <div className="relative h-[380px] sm:h-[460px]">
          <div aria-hidden className="absolute -left-4 top-8 h-[70%] w-24 rounded-3xl bg-gradient-to-b from-brand-400 to-brand-600" />
          <ClipReveal from="bottom" className="absolute left-4 top-0 h-[82%] w-[78%] overflow-hidden rounded-[28px] shadow-2xl shadow-navy-900/20">
            <Image
              src={history.images.primary}
              alt="Lee Enterprises team laying FRP lining on site"
              fill
              sizes="(min-width: 1024px) 40vw, 80vw"
              className="object-cover"
            />
          </ClipReveal>
          <ClipReveal
            from="right"
            delay={0.25}
            className="absolute bottom-0 right-0 h-[48%] w-[50%] overflow-hidden rounded-[24px] border-[6px] border-white shadow-2xl shadow-navy-900/25"
          >
            <Image
              src={history.images.secondary}
              alt="Custom FRP tanks"
              fill
              sizes="(min-width: 1024px) 25vw, 50vw"
              className="object-cover"
            />
          </ClipReveal>
          <Reveal delay={0.5} className="absolute bottom-10 left-0 sm:left-8">
            <div className="rounded-2xl bg-navy-900 px-6 py-5 text-white shadow-2xl shadow-navy-950/40">
              <span className="block text-xs font-semibold uppercase tracking-[0.2em] text-brand-400">
                Since
              </span>
              <span className="font-display text-4xl font-bold">{history.since}</span>
            </div>
          </Reveal>
        </div>

        <Reveal>
          <Eyebrow>{history.eyebrow}</Eyebrow>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">
            {history.title}
          </h2>
          {history.paragraphs.map((p) => (
            <p key={p.slice(0, 24)} className="mt-5 leading-relaxed text-navy-900/70">
              {p}
            </p>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
