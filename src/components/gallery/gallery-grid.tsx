"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight, Expand, Plus, X } from "lucide-react";
import type { GalleryImage } from "@/content/types";

const ease = [0.22, 1, 0.36, 1] as const;

export function GalleryGrid({ images, pageSize }: { images: GalleryImage[]; pageSize: number }) {
  const [visible, setVisible] = useState(pageSize);
  const [open, setOpen] = useState<number | null>(null);

  const shown = images.slice(0, visible);
  const remaining = images.length - visible;

  return (
    <>
      <div className="columns-2 gap-3 sm:gap-4 md:columns-3 lg:columns-4">
        {shown.map((img, i) => (
          <motion.button
            key={img.src}
            type="button"
            onClick={() => setOpen(i)}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease, delay: (i % 4) * 0.06 }}
            className="group relative mb-3 block w-full overflow-hidden rounded-2xl bg-mist shadow-sm ring-1 ring-navy-900/5 [break-inside:avoid] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500 sm:mb-4"
            aria-label={`Open ${img.alt}`}
          >
            <Image
              src={img.src}
              alt={img.alt}
              width={img.width}
              height={img.height}
              sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
              className="h-auto w-full transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <span className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-navy-950/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            <span className="absolute bottom-3 left-3 grid size-10 translate-y-3 place-items-center rounded-full bg-brand-500 text-white opacity-0 shadow-lg transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
              <Expand className="size-4" aria-hidden />
            </span>
          </motion.button>
        ))}
      </div>

      {remaining > 0 && (
        <div className="mt-12 flex flex-col items-center gap-3">
          <button
            type="button"
            onClick={() => setVisible((v) => v + pageSize)}
            className="group inline-flex items-center gap-2 rounded-full bg-navy-900 px-7 py-3.5 font-display text-sm font-semibold text-white shadow-lg shadow-navy-900/20 transition hover:bg-brand-500 hover:shadow-brand-500/30"
          >
            <Plus className="size-4 transition-transform group-hover:rotate-90" aria-hidden />
            Load More Works
          </button>
          <p className="text-sm text-navy-900/60">
            Showing {visible} of {images.length}
          </p>
        </div>
      )}

      <Lightbox images={shown} index={open} onChange={setOpen} />
    </>
  );
}

function Lightbox({
  images,
  index,
  onChange,
}: {
  images: GalleryImage[];
  index: number | null;
  onChange: React.Dispatch<React.SetStateAction<number | null>>;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const isOpen = index !== null;

  const step = useCallback(
    (dir: number) => onChange((i) => (i === null ? i : (i + dir + images.length) % images.length)),
    [images.length, onChange],
  );

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onChange(null);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen, onChange, step]);

  const img = index !== null ? images[index] : null;

  return (
    <AnimatePresence>
      {img && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Image viewer"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-navy-950/95 p-4 backdrop-blur-sm sm:p-10"
          onClick={() => onChange(null)}
        >
          <div aria-hidden className="bg-dots pointer-events-none absolute inset-0 text-white/[0.04]" />

          <AnimatePresence mode="wait">
            <motion.div
              key={img.src}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.3, ease }}
              className="relative"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={img.src}
                alt={img.alt}
                width={img.width}
                height={img.height}
                sizes="90vw"
                quality={90}
                className="h-auto max-h-[82vh] w-auto max-w-[92vw] rounded-xl object-contain shadow-2xl ring-1 ring-white/10"
              />
            </motion.div>
          </AnimatePresence>

          <p className="absolute left-1/2 top-5 -translate-x-1/2 rounded-full bg-white/10 px-4 py-1.5 font-display text-sm text-white/80">
            {index! + 1} / {images.length}
          </p>

          <button
            ref={closeRef}
            type="button"
            onClick={() => onChange(null)}
            aria-label="Close"
            className="absolute right-4 top-4 grid size-11 place-items-center rounded-full bg-white/10 text-white transition hover:bg-brand-500"
          >
            <X className="size-5" aria-hidden />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              step(-1);
            }}
            aria-label="Previous image"
            className="absolute left-3 top-1/2 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white transition hover:bg-brand-500 sm:left-6"
          >
            <ChevronLeft className="size-6" aria-hidden />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              step(1);
            }}
            aria-label="Next image"
            className="absolute right-3 top-1/2 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white transition hover:bg-brand-500 sm:right-6"
          >
            <ChevronRight className="size-6" aria-hidden />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
