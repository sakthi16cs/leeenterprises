import Image from "next/image";
import type { AboutContent } from "@/content/types";
import { Eyebrow } from "@/components/ui/eyebrow";
import { ClipReveal, Reveal, Stagger, StaggerItem } from "@/components/motion/reveal";

export function Expertise({ expertise }: { expertise: AboutContent["expertise"] }) {
  return (
    <section className="relative overflow-hidden bg-mist py-24">
      <div aria-hidden className="bg-diagonal absolute inset-0 text-navy-900/[0.03]" />

      <div className="relative mx-auto max-w-7xl px-5">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <Reveal>
            <Eyebrow>{expertise.eyebrow}</Eyebrow>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">
              {expertise.title}
            </h2>
            {expertise.paragraphs.map((p) => (
              <p key={p.slice(0, 24)} className="mt-5 leading-relaxed text-navy-900/70">
                {p}
              </p>
            ))}
            <ul className="mt-7 flex flex-wrap gap-3">
              {expertise.processes.map((p) => (
                <li
                  key={p}
                  className="rounded-full border border-brand-500/40 bg-white px-4 py-2 text-sm font-medium text-navy-900 shadow-sm"
                >
                  {p}
                </li>
              ))}
            </ul>
          </Reveal>

          <div className="relative h-[340px] sm:h-[420px]">
            <div aria-hidden className="absolute -right-3 top-6 h-full w-full rounded-[28px] bg-gradient-to-br from-brand-500 to-brand-400 [clip-path:polygon(14%_0,100%_0,100%_100%,0_100%)]" />
            <ClipReveal
              from="right"
              className="absolute inset-0 overflow-hidden rounded-[28px] shadow-2xl shadow-navy-900/20 [clip-path:polygon(14%_0,100%_0,100%_100%,0_100%)]"
            >
              <Image
                src={expertise.image}
                alt="FRP coating application"
                fill
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover"
              />
            </ClipReveal>
          </div>
        </div>

        <Reveal className="mt-20 text-center">
          <h3 className="font-display text-xl font-bold text-navy-900">{expertise.applicationsTitle}</h3>
        </Reveal>
        <Stagger className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4" stagger={0.06}>
          {expertise.applications.map((a, i) => (
            <StaggerItem key={a}>
              <div className="group relative overflow-hidden rounded-2xl bg-white px-5 py-6 shadow-sm ring-1 ring-navy-900/5 transition duration-500 hover:-translate-y-1 hover:shadow-xl hover:shadow-navy-900/10">
                <span className="font-display text-xs font-bold text-brand-500">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p className="mt-2 font-display font-semibold text-navy-900">{a}</p>
                <span className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-brand-500 to-brand-400 transition-transform duration-500 group-hover:scale-x-100" />
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
