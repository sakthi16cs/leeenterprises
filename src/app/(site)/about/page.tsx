import type { Metadata } from "next";
import { Director } from "@/components/about/director";
import { Expertise } from "@/components/about/expertise";
import { History } from "@/components/about/history";
import { StatsBand } from "@/components/about/stats-band";
import { Team } from "@/components/about/team";
import { VisionMission } from "@/components/about/vision-mission";
import { CtaBand } from "@/components/home/cta-band";
import { PageHero } from "@/components/site/page-hero";
import { getAboutContent, getHomeContent } from "@/lib/content";

export const metadata: Metadata = {
  title: "About Us | Lee Enterprises - FRP Solutions, Chennai",
  description:
    "Since 2016, Lee Enterprises has delivered FRP fabrication, laying, coating and industrial maintenance across Chennai. Meet our founder, team and mission.",
};

export default async function AboutPage() {
  const [about, home] = await Promise.all([getAboutContent(), getHomeContent()]);

  return (
    <main>
      <PageHero title={about.hero.title} subtitle={about.hero.subtitle} image={about.hero.image} />
      <History history={about.history} />
      <StatsBand stats={about.stats} />
      <Director director={about.director} />
      <VisionMission vision={about.vision} />
      <Expertise expertise={about.expertise} />
      <Team team={about.team} />
      <CtaBand cta={home.cta} />
    </main>
  );
}
