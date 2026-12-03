import { About } from "@/components/home/about";
import { CtaBand } from "@/components/home/cta-band";
import { Hero } from "@/components/home/hero";
import { Projects } from "@/components/home/projects";
import { Services } from "@/components/home/services";
import { getHomeContent, getServices } from "@/lib/content";

export default async function Home() {
  const [content, services] = await Promise.all([getHomeContent(), getServices()]);

  return (
    <main>
      <Hero hero={content.hero} />
      <Services section={content.services} items={services} />
      <About about={content.about} />
      <Projects projects={content.projects} />
      <CtaBand cta={content.cta} />
    </main>
  );
}
