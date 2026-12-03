import { Quote } from "lucide-react";
import type { AboutContent } from "@/content/types";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Reveal } from "@/components/motion/reveal";

export function Director({ director }: { director: AboutContent["director"] }) {
  const initial = director.name.replace(/^Mr\.?\s*/, "").charAt(0);

  return (
    <section className="relative overflow-hidden bg-mist py-24">
      <div aria-hidden className="bg-dots absolute -left-6 bottom-16 h-56 w-40 text-navy-900/10" />

      <div className="relative mx-auto grid max-w-7xl items-start gap-12 px-5 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <Reveal x={-30} y={0} className="lg:sticky lg:top-28">
          <figure className="relative overflow-hidden rounded-[28px] bg-navy-900 p-8 text-white shadow-2xl shadow-navy-950/30 sm:p-10">
            <div aria-hidden className="bg-diagonal absolute inset-0 text-white/[0.04]" />
            <div aria-hidden className="absolute -right-16 -top-16 size-56 rounded-full bg-brand-500/25 blur-3xl" />
            <Quote className="relative size-12 fill-brand-500 text-brand-500" aria-hidden />
            <blockquote className="relative mt-6 font-display text-xl font-semibold italic leading-relaxed sm:text-2xl">
              &ldquo;{director.quote}&rdquo;
            </blockquote>
            <figcaption className="relative mt-8 flex items-center gap-4 border-t border-white/10 pt-6">
              <span className="grid size-14 place-items-center rounded-full bg-gradient-to-br from-brand-500 to-brand-400 font-display text-2xl font-bold ring-4 ring-white/10">
                {initial}
              </span>
              <span>
                <span className="block font-display text-lg font-semibold">{director.name}</span>
                <span className="text-sm text-white/65">{director.role}</span>
              </span>
            </figcaption>
          </figure>
        </Reveal>

        <Reveal>
          <Eyebrow>{director.eyebrow}</Eyebrow>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">
            {director.title}
          </h2>
          <p className="mt-6 font-medium text-navy-900">{director.greeting}</p>
          {director.paragraphs.map((p) => (
            <p key={p.slice(0, 24)} className="mt-4 leading-relaxed text-navy-900/70">
              {p}
            </p>
          ))}
          <p className="mt-8 border-l-4 border-brand-500 pl-4 font-display">
            <span className="block font-semibold text-navy-900">{director.name}</span>
            <span className="text-sm text-navy-900/60">{director.role}</span>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
