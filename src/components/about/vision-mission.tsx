import { CircleCheck } from "lucide-react";
import type { AboutContent } from "@/content/types";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Icon } from "@/components/ui/icon";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal";

export function VisionMission({ vision }: { vision: AboutContent["vision"] }) {
  return (
    <section id="vision" className="relative scroll-mt-20 overflow-hidden bg-white py-24">
      <div aria-hidden className="bg-dots absolute right-0 top-16 h-48 w-56 text-brand-500/20" />

      <div className="relative mx-auto max-w-7xl px-5">
        <Reveal className="mx-auto max-w-2xl text-center">
          <Eyebrow align="center">{vision.eyebrow}</Eyebrow>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">
            {vision.title}
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-7 lg:grid-cols-2">
          <Reveal x={-30} y={0}>
            <article className="group relative h-full overflow-hidden rounded-[28px] bg-gradient-to-br from-navy-800 to-navy-950 p-8 text-white shadow-2xl shadow-navy-950/25 sm:p-10">
              <div aria-hidden className="bg-diagonal absolute inset-0 text-white/[0.04]" />
              <span className="relative grid size-14 place-items-center rounded-2xl bg-gradient-to-br from-brand-500 to-brand-400 shadow-lg shadow-brand-500/40 transition duration-500 group-hover:rotate-[-8deg]">
                <Icon name="eye" className="size-6" />
              </span>
              <h3 className="relative mt-6 font-display text-2xl font-bold">Our Vision</h3>
              <p className="relative mt-4 text-lg leading-relaxed text-white/80">{vision.statement}</p>
              <span
                aria-hidden
                className="text-stroke pointer-events-none absolute -bottom-6 right-4 select-none font-display text-[7rem] font-black leading-none text-white/10"
              >
                01
              </span>
            </article>
          </Reveal>

          <Reveal x={30} y={0} delay={0.1}>
            <article className="group relative h-full overflow-hidden rounded-[28px] bg-mist p-8 ring-1 ring-navy-900/5 sm:p-10">
              <span className="grid size-14 place-items-center rounded-2xl bg-navy-900 text-white shadow-lg shadow-navy-900/30 transition duration-500 group-hover:rotate-[-8deg]">
                <Icon name="target" className="size-6" />
              </span>
              <h3 className="mt-6 font-display text-2xl font-bold text-navy-900">{vision.missionTitle}</h3>
              <Stagger className="mt-5 space-y-3" stagger={0.08}>
                {vision.mission.map((m) => (
                  <StaggerItem key={m}>
                    <p className="flex items-start gap-3 rounded-xl bg-white px-4 py-3 text-navy-900/80 shadow-sm transition hover:translate-x-1 hover:shadow-md">
                      <CircleCheck className="mt-0.5 size-5 shrink-0 text-brand-500" aria-hidden />
                      {m}
                    </p>
                  </StaggerItem>
                ))}
              </Stagger>
              <span
                aria-hidden
                className="text-stroke pointer-events-none absolute -bottom-6 right-4 select-none font-display text-[7rem] font-black leading-none text-navy-900/10"
              >
                02
              </span>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
