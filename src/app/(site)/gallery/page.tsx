import type { Metadata } from "next";
import { GalleryGrid } from "@/components/gallery/gallery-grid";
import { CtaBand } from "@/components/home/cta-band";
import { Reveal } from "@/components/motion/reveal";
import { PageHero } from "@/components/site/page-hero";
import { Eyebrow } from "@/components/ui/eyebrow";
import { getGallery, getHomeContent } from "@/lib/content";

export const metadata: Metadata = {
  title: "Gallery | Lee Enterprises - FRP Solutions, Chennai",
  description:
    "Browse FRP products, statues, planters, linings, marine and fabrication works delivered by Lee Enterprises, Chennai.",
};

export default async function GalleryPage() {
  const [gallery, home] = await Promise.all([getGallery(), getHomeContent()]);

  return (
    <main>
      <PageHero title={gallery.hero.title} subtitle={gallery.hero.subtitle} image={gallery.hero.image} />

      <section className="relative overflow-hidden py-20 lg:py-28">
        <div aria-hidden className="bg-dots absolute -right-10 top-10 h-64 w-72 text-navy-900/10" />
        <div className="relative mx-auto max-w-7xl px-5">
          <Reveal className="mx-auto mb-14 max-w-2xl text-center">
            <Eyebrow align="center">{gallery.eyebrow}</Eyebrow>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">
              {gallery.title}
            </h2>
            <p className="mt-4 text-navy-900/70">{gallery.subtitle}</p>
          </Reveal>

          <GalleryGrid images={gallery.images} pageSize={gallery.pageSize} />
        </div>
      </section>

      <CtaBand cta={home.cta} />
    </main>
  );
}
