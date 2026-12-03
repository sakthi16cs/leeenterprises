import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { Link as Crumb } from "@/content/types";
import { ClipReveal, Reveal, WordReveal } from "@/components/motion/reveal";

export function PageHero({
  title,
  subtitle,
  image,
  crumbs = [],
}: {
  title: string;
  subtitle: string;
  image: string;
  crumbs?: Crumb[];
}) {
  return (
    <section className="relative isolate overflow-hidden bg-navy-900 text-white">
      <div
        aria-hidden
        className="absolute inset-0 -z-20 bg-[radial-gradient(ellipse_at_15%_40%,#173b7a_0%,#0a1f47_45%,#061430_100%)]"
      />
      <div aria-hidden className="bg-diagonal absolute inset-y-0 left-0 -z-20 w-1/2 text-white/[0.03]" />
      <div
        aria-hidden
        className="bg-dots absolute bottom-16 left-0 -z-10 h-36 w-72 text-white/25 [mask-image:linear-gradient(to_right,black,transparent)]"
      />

      <div aria-hidden className="absolute inset-y-0 right-0 -z-10 w-full opacity-25 md:w-[48%] md:opacity-100">
        <div className="absolute inset-y-0 -left-3 hidden w-full bg-brand-500 [clip-path:polygon(18%_0,100%_0,100%_100%,0_100%)] md:block" />
        <ClipReveal
          from="right"
          className="absolute inset-0 md:[clip-path:polygon(18%_0,100%_0,100%_100%,0_100%)]"
        >
          <Image src={image} alt="" fill preload quality={90} sizes="(min-width: 768px) 60vw, 100vw" className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-navy-900/60 to-transparent" />
        </ClipReveal>
      </div>

      <div className="relative mx-auto max-w-7xl px-5 pb-28 pt-40 lg:pb-32 lg:pt-44">
        <Reveal y={12}>
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-white/70">
            <Link href="/" className="transition-colors hover:text-brand-400">
              Home
            </Link>
            {crumbs.map((c) => (
              <span key={c.href} className="flex items-center gap-2">
                <ChevronRight className="size-4 text-brand-500" aria-hidden />
                <Link href={c.href} className="transition-colors hover:text-brand-400">
                  {c.label}
                </Link>
              </span>
            ))}
            <ChevronRight className="size-4 text-brand-500" aria-hidden />
            <span aria-current="page" className="text-brand-400">
              {title}
            </span>
          </nav>
        </Reveal>
        <h1 className="mt-4 font-display text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
          <WordReveal text={title} delay={0.15} />
        </h1>
        <Reveal delay={0.45}>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-white/80 sm:text-lg">{subtitle}</p>
        </Reveal>
      </div>

      <svg
        aria-hidden
        viewBox="0 0 1440 100"
        preserveAspectRatio="none"
        className="absolute inset-x-0 bottom-0 h-12 w-full sm:h-16 lg:h-20"
      >
        <path
          d="M0 50C300 0 640 10 900 50C1100 80 1300 80 1440 40"
          fill="none"
          stroke="var(--color-brand-500)"
          strokeWidth="3"
          vectorEffect="non-scaling-stroke"
        />
        <path d="M0 64C300 14 640 24 900 64C1100 94 1300 94 1440 54V100H0Z" fill="white" />
      </svg>
    </section>
  );
}
