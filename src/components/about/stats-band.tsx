import type { Stat } from "@/content/types";
import { Icon } from "@/components/ui/icon";
import { Counter } from "@/components/motion/counter";
import { Stagger, StaggerItem } from "@/components/motion/reveal";

export function StatsBand({ stats }: { stats: Stat[] }) {
  return (
    <section className="bg-white px-5 pb-24">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[28px] bg-navy-900 px-6 py-12 text-white shadow-2xl shadow-navy-950/25 sm:px-12">
        <div aria-hidden className="bg-dots absolute -left-4 top-0 h-full w-56 text-white/10" />
        <div aria-hidden className="bg-diagonal absolute inset-0 text-white/[0.03]" />
        <div aria-hidden className="absolute -right-24 -top-24 size-72 rounded-full bg-brand-500/20 blur-3xl" />

        <Stagger className="relative grid grid-cols-2 gap-y-10 lg:grid-cols-4 lg:divide-x lg:divide-white/10">
          {stats.map((s) => (
            <StaggerItem key={s.label} className="flex flex-col items-center text-center">
              <span className="grid size-14 place-items-center rounded-2xl bg-gradient-to-br from-brand-500 to-brand-400 shadow-lg shadow-brand-500/30">
                <Icon name={s.icon} className="size-6" />
              </span>
              <Counter
                value={s.value}
                suffix={s.suffix}
                className="mt-4 font-display text-3xl font-bold sm:text-4xl"
              />
              <span className="mt-1 text-sm text-white/65">{s.label}</span>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
