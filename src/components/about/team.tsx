import Image from "next/image";
import type { AboutContent } from "@/content/types";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal";

const initials = (name: string) =>
  name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

export function Team({ team }: { team: AboutContent["team"] }) {
  return (
    <section className="relative overflow-hidden bg-white py-24">
      <div aria-hidden className="bg-dots absolute -left-6 top-24 h-56 w-40 text-navy-900/10" />

      <div className="relative mx-auto max-w-7xl px-5">
        <Reveal className="mx-auto max-w-2xl text-center">
          <Eyebrow align="center">{team.eyebrow}</Eyebrow>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">
            {team.title}
          </h2>
          <p className="mt-3 text-navy-900/65">{team.subtitle}</p>
        </Reveal>

        <Stagger className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {team.members.map((m) => (
            <StaggerItem key={m.name}>
              <article className="group relative flex items-center gap-5 overflow-hidden rounded-2xl bg-mist p-6 ring-1 ring-navy-900/5 transition duration-500 hover:-translate-y-1 hover:bg-white hover:shadow-2xl hover:shadow-navy-900/10">
                <span className="relative grid size-20 shrink-0 place-items-center overflow-hidden rounded-2xl bg-gradient-to-br from-navy-800 to-navy-950 font-display text-2xl font-bold text-white ring-4 ring-white transition duration-500 group-hover:ring-brand-500/40">
                  {m.photo ? (
                    <Image src={m.photo} alt={m.name} fill sizes="80px" className="object-cover" />
                  ) : (
                    initials(m.name)
                  )}
                </span>
                <span>
                  <span className="block font-display text-lg font-semibold text-navy-900">{m.name}</span>
                  <span className="text-sm font-medium text-brand-600">{m.role}</span>
                </span>
                <span
                  aria-hidden
                  className="bg-dots absolute -right-2 -top-2 h-16 w-20 text-navy-900/10 transition-colors duration-500 group-hover:text-brand-500/30"
                />
                <span className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-brand-500 to-brand-400 transition-transform duration-500 group-hover:scale-x-100" />
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
