import { Footer } from "@/components/site/footer";
import { Header } from "@/components/site/header";
import { getServices, getSiteSettings } from "@/lib/content";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const [settings, allServices] = await Promise.all([getSiteSettings(), getServices()]);
  const services = allServices.map(({ slug, title }) => ({ slug, title }));

  return (
    <>
      <Header settings={settings} services={services} />
      {children}
      <Footer settings={settings} services={services} />
    </>
  );
}
