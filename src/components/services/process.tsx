import type { ServicesPageContent } from "@/content/types";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Icon } from "@/components/ui/icon";
import { ClipReveal, Reveal, Stagger, StaggerItem } from "@/components/motion/reveal";

export function Process({ process }: { process: ServicesPageContent["process"] }) {
  return (
    <section className="relative isolate overflow-hidden bg-navy-900 py-24 text-white">
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_80%_10%,#173b7a_0%,#0a1f47_50%,#061430_100%)]"
      />
      <div aria-hidden className="bg-diagonal absolute inset-0 -z-10 text-white/[0.03]" />
      <div aria-hidden className="bg-dots absolute -left-4 bottom-10 -z-10 h-48 w-64 text-white/15" />
      <div aria-hidden className="absolute -right-32 top-10 -z-10 size-96 rounded-full bg-brand-500/15 blur-3xl" />

      <div className="mx-auto max-w-7xl px-5">
        <Reveal className="mx-auto max-w-2xl text-center">
          <Eyebrow align="center">{process.eyebrow}</Eyebrow>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight sm:text-4xl">{process.title}</h2>
          <p className="mt-4 text-white/70">{process.description}</p>
        </Reveal>

        <ClipReveal from="left" className="mx-auto mt-14 hidden h-0.5 max-w-5xl lg:block">
          <div className="h-full bg-gradient-to-r from-transparent via-brand-500 to-transparent" />
        </ClipReveal>

        <Stagger className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3" stagger={0.1}>
          {process.steps.map((step, i) => (
            <StaggerItem key={step.title}>
              <article className="group relative h-full overflow-hidden rounded-2xl bg-white/[0.04] p-7 ring-1 ring-white/10 backdrop-blur transition duration-500 hover:-translate-y-1 hover:bg-white/[0.08] hover:ring-brand-500/50">
                <span
                  aria-hidden
                  className="text-stroke pointer-events-none absolute -right-2 -top-4 select-none font-display text-8xl font-black leading-none text-white/10 transition-colors duration-500 group-hover:text-brand-500/40"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="grid size-14 place-items-center rounded-2xl bg-gradient-to-br from-brand-500 to-brand-400 shadow-lg shadow-brand-500/30 transition duration-500 group-hover:rotate-[-8deg]">
                  <Icon name={step.icon} className="size-6" />
                </span>
                <h3 className="mt-6 font-display text-xl font-semibold">{step.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/70">{step.description}</p>
                <span className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-brand-500 to-brand-400 transition-transform duration-500 group-hover:scale-x-100" />
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
