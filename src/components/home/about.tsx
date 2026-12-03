import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CircleCheck } from "lucide-react";
import type { HomeContent } from "@/content/types";
import { ClipReveal, Reveal } from "@/components/motion/reveal";
import { Eyebrow } from "@/components/ui/eyebrow";

const slant = "[clip-path:polygon(22%_0,100%_0,78%_100%,0_100%)]";

export function About({ about }: { about: HomeContent["about"] }) {
  return (
    <section id="about" className="relative scroll-mt-20 overflow-hidden bg-white py-24">
      <div aria-hidden className="bg-dots absolute right-0 top-10 h-40 w-64 text-navy-900/10" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-5 lg:grid-cols-2">
        <div className="relative h-[340px] sm:h-[420px]">
          <Reveal x={-40} y={0} className="absolute left-0 top-8 h-[55%] w-[14%]">
            <div className={`size-full bg-gradient-to-b from-brand-400 to-brand-600 ${slant}`} />
          </Reveal>

          <div className={`absolute left-[6%] top-0 h-[88%] w-[64%] ${slant}`}>
            <ClipReveal from="left" className="relative size-full">
              <Image
                src={about.images.primary}
                alt="Industrial plant with FRP installations"
                fill
                sizes="(min-width: 1024px) 32vw, 64vw"
                className="object-cover"
              />
            </ClipReveal>
          </div>

          <div className={`absolute right-[6%] top-[16%] h-[72%] w-[46%] bg-white p-2 ${slant}`}>
            <div className={`relative size-full ${slant}`}>
              <ClipReveal from="right" delay={0.25} className="relative size-full">
                <Image
                  src={about.images.secondary}
                  alt="FRP pipes manufactured by Lee Enterprises"
                  fill
                  sizes="(min-width: 1024px) 24vw, 46vw"
                  className="object-cover"
                />
              </ClipReveal>
            </div>
          </div>

          <Reveal x={40} y={0} delay={0.4} className="absolute bottom-0 right-0 h-[42%] w-[12%]">
            <div className={`size-full bg-navy-800 ${slant}`} />
          </Reveal>
        </div>

        <Reveal className="relative">
          <Eyebrow>{about.eyebrow}</Eyebrow>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">
            {about.title}
          </h2>
          <p className="mt-5 leading-relaxed text-navy-900/70">{about.description}</p>

          <ul className="mt-7 flex flex-wrap gap-x-6 gap-y-3">
            {about.points.map((p) => (
              <li key={p} className="flex items-center gap-2 text-sm font-medium text-navy-900">
                <CircleCheck className="size-5 text-brand-500" aria-hidden />
                {p}
              </li>
            ))}
          </ul>

          <Link
            href={about.cta.href}
            className="group mt-9 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand-500 to-brand-400 px-7 py-3.5 text-sm font-semibold text-white shadow-xl shadow-brand-500/30 transition hover:-translate-y-0.5"
          >
            {about.cta.label}
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </Link>

          <p
            aria-hidden
            className="pointer-events-none absolute -bottom-20 right-0 select-none text-right font-display italic leading-none text-navy-900/10"
          >
            <span className="text-stroke block text-8xl font-black">FRP</span>
            <span className="block text-2xl font-bold tracking-[0.3em]">SOLUTIONS</span>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
