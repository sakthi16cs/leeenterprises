"use client";

import { ChevronDown, Menu, Phone, X } from "lucide-react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import type { Link as NavLink, Service, SiteSettings } from "@/content/types";
import { Logo } from "./logo";

const isActive = (href: string, pathname: string) =>
  href === "/" ? pathname === "/" : href.startsWith("/") && pathname.startsWith(href);

const edge = "max(1.25rem, calc((100vw - 80rem) / 2 + 1.25rem))";

export function Header({
  settings,
  services,
}: {
  settings: SiteSettings;
  services: Pick<Service, "slug" | "title">[];
}) {
  const { company, nav, quoteCta } = settings;
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 40));

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
        scrolled ? "bg-navy-950/90 shadow-lg shadow-black/20 backdrop-blur-md" : ""
      }`}
    >
      <div className="flex items-stretch">
        <Link
          href="/"
          aria-label={company.name}
          style={{ paddingLeft: edge }}
          className={`relative flex items-center rounded-br-[64px] bg-white pr-14 shadow-xl shadow-navy-950/10 transition-all duration-500 ${
            scrolled ? "py-3.5" : "py-6"
          }`}
        >
          <Logo />
        </Link>

        <div
          style={{ paddingRight: edge }}
          className="flex flex-1 items-center justify-end gap-6 pl-6 text-white xl:gap-8"
        >
          <nav className="hidden items-center gap-7 text-sm font-medium lg:flex">
            {nav.map((item) =>
              item.label === "Services" ? (
                <ServicesMenu
                  key={item.label}
                  item={item}
                  services={services}
                  active={isActive(item.href, pathname)}
                />
              ) : (
                <Link
                  key={item.label}
                  href={item.href}
                  className={`relative py-2 transition-colors hover:text-brand-400 after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:origin-left after:rounded-full after:bg-brand-500 after:transition-transform after:duration-300 hover:after:scale-x-100 ${
                    isActive(item.href, pathname) ? "text-brand-400 after:scale-x-100" : "after:scale-x-0"
                  }`}
                >
                  {item.label}
                </Link>
              ),
            )}
          </nav>

          <a
            href={`tel:${company.phones[0].replace(/\s/g, "")}`}
            className="hidden items-center gap-2.5 text-sm font-medium xl:flex"
          >
            <span className="grid size-9 place-items-center rounded-full bg-brand-500 shadow-lg shadow-brand-500/30">
              <Phone className="size-4" aria-hidden />
            </span>
            {company.phones[0]}
          </a>

          <a
            href={quoteCta.href}
            className="hidden rounded-full bg-gradient-to-r from-brand-500 to-brand-400 px-6 py-2.5 text-sm font-semibold shadow-lg shadow-brand-500/30 transition hover:-translate-y-0.5 hover:shadow-brand-500/50 sm:inline-flex"
          >
            {quoteCta.label}
          </a>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="grid size-11 place-items-center rounded-full bg-white/10 backdrop-blur lg:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-x-4 top-full mt-3 rounded-2xl bg-navy-950/95 p-4 text-white shadow-2xl backdrop-blur lg:hidden"
          >
            {nav.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setOpen(false)}
                className={`block rounded-xl px-4 py-3 font-medium hover:bg-white/10 ${
                  isActive(item.href, pathname) ? "text-brand-400" : ""
                }`}
              >
                {item.label}
              </Link>
            ))}
            <a
              href={quoteCta.href}
              onClick={() => setOpen(false)}
              className="mt-2 block rounded-xl bg-brand-500 px-4 py-3 text-center font-semibold"
            >
              {quoteCta.label}
            </a>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

function ServicesMenu({
  item,
  services,
  active,
}: {
  item: NavLink;
  services: Pick<Service, "slug" | "title">[];
  active: boolean;
}) {
  return (
    <div className="group relative">
      <Link
        href={item.href}
        className={`flex items-center gap-1 py-2 transition-colors hover:text-brand-400 ${active ? "text-brand-400" : ""}`}
      >
        {item.label}
        <ChevronDown className="size-4 transition-transform duration-300 group-hover:rotate-180" />
      </Link>
      <div className="invisible absolute left-1/2 top-full w-64 -translate-x-1/2 translate-y-2 pt-3 opacity-0 transition-all duration-300 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
        <div className="rounded-2xl bg-white p-2 text-navy-900 shadow-2xl shadow-navy-950/20">
          {services.map((s) => (
            <Link
              key={s.slug}
              href={`/services/${s.slug}`}
              className="flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm transition-colors hover:bg-mist hover:text-brand-600"
            >
              <span className="size-1.5 rounded-full bg-brand-500" />
              {s.title}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
