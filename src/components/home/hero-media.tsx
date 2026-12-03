"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";

const CLIP =
  "M0.2,0 L1,0 L1,1 L0.1,1 C0.03,0.82 0.0,0.6 0.06,0.4 C0.1,0.26 0.15,0.12 0.2,0 Z";
const EDGE =
  "M0.165,0 C0.12,0.12 0.065,0.26 0.03,0.4 C-0.03,0.6 -0.005,0.82 0.065,1";

export function HeroMedia({ src, alt }: { src: string; alt: string }) {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 700], [0, 50]);

  return (
    <div aria-hidden className="absolute inset-y-0 right-0 -z-10 w-full lg:w-[54%]">
      <svg className="absolute size-0">
        <clipPath id="hero-clip" clipPathUnits="objectBoundingBox">
          <path d={CLIP} />
        </clipPath>
      </svg>

      <div className="absolute inset-0 overflow-hidden opacity-25 lg:opacity-100 lg:[clip-path:url(#hero-clip)]">
        <motion.div
          initial={{ opacity: 0, scale: 1.08 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0"
        >
          <motion.div style={{ y }} className="absolute -top-8 bottom-0 inset-x-0">
            <Image
              src={src}
              alt={alt}
              fill
              preload
              quality={90}
              sizes="(min-width: 1024px) 70vw, 100vw"
              className="object-cover object-center"
            />
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-r from-navy-900/70 via-navy-900/10 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-navy-950/50 to-transparent" />
        </motion.div>
      </div>

      <svg
        viewBox="0 0 1 1"
        preserveAspectRatio="none"
        className="absolute inset-0 hidden size-full overflow-visible lg:block"
      >
        <motion.path
          d={EDGE}
          fill="none"
          stroke="var(--color-brand-500)"
          strokeWidth={3}
          vectorEffect="non-scaling-stroke"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
        />
      </svg>
    </div>
  );
}
