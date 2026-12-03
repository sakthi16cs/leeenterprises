import type { Metadata } from "next";
import { Clock, Mail, MapPin, Navigation, Phone } from "lucide-react";
import { ContactForm } from "@/components/contact/contact-form";
import { Reveal } from "@/components/motion/reveal";
import { PageHero } from "@/components/site/page-hero";
import { Eyebrow } from "@/components/ui/eyebrow";
import { SocialIcon } from "@/components/ui/icon";
import { getContactContent, getServices, getSiteSettings } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact Us | Lee Enterprises - FRP Solutions, Chennai",
  description:
    "Contact Lee Enterprises, West Tambaram, Chennai for FRP maintenance, laying, coating, fabrication and supplies. Call +91 99624 11978.",
};

export default async function ContactPage() {
  const [contact, settings, services] = await Promise.all([getContactContent(), getSiteSettings(), getServices()]);
  const { company } = settings;

  const details = [
    { icon: MapPin, label: "Address", lines: [{ text: company.address }] },
    {
      icon: Phone,
      label: "Phone",
      lines: company.phones.map((p) => ({ text: p, href: `tel:${p.replace(/\s/g, "")}` })),
    },
    { icon: Mail, label: "Email", lines: company.emails.map((e) => ({ text: e, href: `mailto:${e}` })) },
    { icon: Clock, label: "Working Hours", lines: [{ text: company.hours }] },
  ];

  return (
    <main>
      <PageHero title={contact.hero.title} subtitle={contact.hero.subtitle} image={contact.hero.image} />

      <section className="relative overflow-hidden py-20 lg:py-28">
        <div aria-hidden className="bg-dots absolute -left-10 top-24 h-64 w-72 text-navy-900/10" />
        <div className="relative mx-auto grid max-w-7xl gap-8 px-5 lg:grid-cols-[420px_1fr] lg:gap-10">
          <Reveal x={-30} y={0}>
            <div className="relative h-full overflow-hidden rounded-3xl bg-navy-900 p-8 text-white shadow-2xl shadow-navy-950/20 sm:p-10">
              <div aria-hidden className="bg-diagonal absolute inset-0 text-white/[0.04]" />
              <div aria-hidden className="absolute -right-16 -top-16 size-56 rounded-full bg-brand-500/25 blur-3xl" />
              <div className="relative">
                <Eyebrow>{contact.help.eyebrow}</Eyebrow>
                <h2 className="mt-4 font-display text-3xl font-bold tracking-tight">{contact.help.title}</h2>
                <p className="mt-4 text-sm leading-relaxed text-white/70">{contact.help.intro}</p>

                <ul className="mt-10 space-y-7">
                  {details.map(({ icon: IconCmp, label, lines }) => (
                    <li key={label} className="flex gap-4">
                      <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-brand-500 shadow-lg shadow-brand-500/30">
                        <IconCmp className="size-5" aria-hidden />
                      </span>
                      <div className="min-w-0">
                        <p className="font-display text-xs font-semibold uppercase tracking-[0.15em] text-brand-400">{label}</p>
                        {lines.map((l) =>
                          "href" in l && l.href ? (
                            <a key={l.text} href={l.href} className="mt-1 block break-words text-sm text-white/90 transition-colors hover:text-brand-400">
                              {l.text}
                            </a>
                          ) : (
                            <p key={l.text} className="mt-1 text-sm leading-relaxed text-white/90">
                              {l.text}
                            </p>
                          ),
                        )}
                      </div>
                    </li>
                  ))}
                </ul>

                <div className="mt-10 flex items-center gap-3 border-t border-white/10 pt-8">
                  {company.socials.map((s) => (
                    <a
                      key={s.platform}
                      href={s.href}
                      aria-label={s.platform}
                      className="grid size-10 place-items-center rounded-full bg-white/10 transition hover:-translate-y-0.5 hover:bg-brand-500"
                    >
                      <SocialIcon platform={s.platform} className="size-4" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal x={30} y={0} delay={0.1}>
            <div className="h-full rounded-3xl bg-white p-8 shadow-xl shadow-navy-900/5 ring-1 ring-navy-900/5 sm:p-10">
              <Eyebrow>{contact.form.eyebrow}</Eyebrow>
              <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-navy-900">{contact.form.title}</h2>
              <p className="mb-8 mt-3 text-navy-900/70">{contact.form.subtitle}</p>
              <ContactForm
                services={services.map((s) => s.title)}
                submitLabel={contact.form.submitLabel}
                successMessage={contact.form.successMessage}
              />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="relative">
        <iframe
          title={`${company.name} location map`}
          src={contact.map.embedUrl}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="block h-[460px] w-full border-0 grayscale-[35%]"
        />
        <div className="pointer-events-none absolute inset-0 mx-auto flex max-w-7xl items-end px-5 pb-10 pt-16 sm:items-center">
          <Reveal className="pointer-events-auto">
            <div className="max-w-xs rounded-2xl bg-white p-6 shadow-2xl shadow-navy-950/20">
              <p className="font-display text-lg font-semibold text-navy-900">{contact.map.title}</p>
              <p className="mt-2 text-sm leading-relaxed text-navy-900/70">{company.address}</p>
              <a
                href={contact.map.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2 rounded-full bg-navy-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-500"
              >
                <Navigation className="size-4" aria-hidden />
                Get Directions
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
