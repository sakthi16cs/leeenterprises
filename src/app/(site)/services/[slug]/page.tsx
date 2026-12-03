import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/home/cta-band";
import { ClipReveal, Reveal, Stagger, StaggerItem } from "@/components/motion/reveal";
import { ServiceSidebar } from "@/components/services/service-sidebar";
import { PageHero } from "@/components/site/page-hero";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Icon } from "@/components/ui/icon";
import { getHomeContent, getService, getServices, getSiteSettings } from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  try {
    const services = await getServices();
    if (services.length === 0) {
      // Cache Components requires ≥1 param at build time (e.g. empty DB before seed).
      return [{ slug: "__placeholder__" }];
    }
    return services.map((s) => ({ slug: s.slug }));
  } catch {
    return [{ slug: "__placeholder__" }];
  }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = await getService((await params).slug);
  if (!service) return {};
  return {
    title: `${service.title} | Lee Enterprises - FRP Solutions, Chennai`,
    description: service.summary,
  };
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  if (slug === "__placeholder__") notFound();

  const [service, services, settings, home] = await Promise.all([
    getService(slug),
    getServices(),
    getSiteSettings(),
    getHomeContent(),
  ]);
  if (!service) notFound();

  return (
    <main>
      <PageHero
        title={service.title}
        subtitle={service.summary}
        image={service.image}
        crumbs={[{ label: "Services", href: "/services" }]}
      />

      <section className="relative bg-white py-20">
        <div aria-hidden className="bg-dots absolute right-0 top-10 h-40 w-64 text-navy-900/10" />

        <div className="relative mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-[1fr_340px]">
          <div className="min-w-0">
            <Reveal>
              <Eyebrow>Overview</Eyebrow>
              <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">
                {service.title}
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-navy-900/70">{service.overview}</p>
            </Reveal>

            <ClipReveal className="relative mt-10 h-72 overflow-hidden rounded-[28px] shadow-2xl shadow-navy-900/15 sm:h-96">
              <Image
                src={service.image}
                alt={service.title}
                fill
                quality={90}
                sizes="(min-width: 1024px) 60vw, 100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/40 to-transparent" />
            </ClipReveal>

            <Stagger className={`mt-12 grid gap-6 ${service.sections.length > 1 ? "md:grid-cols-2" : ""}`}>
              {service.sections.map((sec, i) => (
                <StaggerItem
                  key={sec.title}
                  className={service.sections.length === 3 && i === 0 ? "md:col-span-2" : ""}
                >
                  <article className="group relative h-full overflow-hidden rounded-2xl bg-mist p-7 ring-1 ring-navy-900/5 transition duration-500 hover:-translate-y-1 hover:bg-white hover:shadow-2xl hover:shadow-navy-900/10">
                    <span className="grid size-12 place-items-center rounded-xl bg-gradient-to-br from-brand-500 to-brand-400 text-white shadow-lg shadow-brand-500/30 transition duration-500 group-hover:rotate-[-8deg]">
                      <Icon name={sec.icon} className="size-5" />
                    </span>
                    <h3 className="mt-5 font-display text-xl font-semibold text-navy-900">{sec.title}</h3>
                    <p className="mt-3 leading-relaxed text-navy-900/70">{sec.body}</p>
                    <span className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-brand-500 to-brand-400 transition-transform duration-500 group-hover:scale-x-100" />
                  </article>
                </StaggerItem>
              ))}
            </Stagger>

            {service.uses && (
              <div className="mt-16">
                <Reveal>
                  <Eyebrow>Applications</Eyebrow>
                  <h2 className="mt-4 font-display text-2xl font-bold tracking-tight text-navy-900 sm:text-3xl">
                    Where {service.title} Is Used
                  </h2>
                  <p className="mt-3 text-navy-900/70">{service.uses.intro}</p>
                </Reveal>
                <Stagger className="mt-8 grid gap-4 sm:grid-cols-2" stagger={0.05}>
                  {service.uses.items.map((u, i) => (
                    <StaggerItem key={u.title}>
                      <div className="group flex h-full gap-4 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-navy-900/5 transition duration-500 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-navy-900/10 hover:ring-brand-500/30">
                        <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-navy-900 font-display text-sm font-bold text-white transition-colors duration-500 group-hover:bg-brand-500">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span>
                          <span className="block font-display font-semibold text-navy-900">{u.title}</span>
                          <span className="mt-1 block text-sm leading-relaxed text-navy-900/65">{u.description}</span>
                        </span>
                      </div>
                    </StaggerItem>
                  ))}
                </Stagger>
                <Reveal>
                  <p className="mt-8 border-l-4 border-brand-500 pl-4 text-navy-900/80">{service.uses.outro}</p>
                </Reveal>
              </div>
            )}

            <div className="mt-16">
              <Reveal>
                <Eyebrow>Gallery</Eyebrow>
                <h2 className="mt-4 font-display text-2xl font-bold tracking-tight text-navy-900 sm:text-3xl">
                  Our {service.title} Works
                </h2>
              </Reveal>
              <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4 sm:grid-rows-[repeat(2,11rem)]">
                {service.gallery.map((src, i) => (
                  <ClipReveal
                    key={src}
                    from={i % 2 ? "right" : "bottom"}
                    delay={i * 0.1}
                    className={`group relative overflow-hidden rounded-2xl ${
                      i === 0 ? "col-span-2 row-span-2 h-64 sm:h-auto" : "h-40 sm:h-auto"
                    } ${i === 3 ? "col-span-2" : ""}`}
                  >
                    <Image
                      src={src}
                      alt={`${service.title} project ${i + 1}`}
                      fill
                      sizes="(min-width: 1024px) 30vw, 50vw"
                      className="object-cover transition duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-navy-950/0 transition duration-500 group-hover:bg-navy-950/30" />
                  </ClipReveal>
                ))}
              </div>
            </div>
          </div>

          <ServiceSidebar services={services} activeSlug={service.slug} company={settings.company} />
        </div>
      </section>

      <CtaBand cta={home.cta} />
    </main>
  );
}
