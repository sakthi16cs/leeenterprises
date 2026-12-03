import type {
  AboutContent,
  ContactContent,
  GalleryContent,
  HomeContent,
  Service,
  ServicesPageContent,
  SiteSettings,
} from "@/content/types";

type DbService = {
  slug: string;
  title: string;
  summary: string;
  image: string;
  icon: string;
  overview: string;
  usesIntro: string | null;
  usesOutro: string | null;
  sections: { icon: string; title: string; body: string; sortOrder: number }[];
  uses: { title: string; description: string; sortOrder: number }[];
  gallery: { src: string; sortOrder: number }[];
};

export function parseJson<T>(raw: string): T {
  return JSON.parse(raw) as T;
}

export function mapService(row: DbService): Service {
  const sections = [...row.sections]
    .sort((a, b) => a.sortOrder - b.sortOrder)
    .map((s) => ({
      icon: s.icon as Service["sections"][number]["icon"],
      title: s.title,
      body: s.body,
    }));

  const useItems = [...row.uses]
    .sort((a, b) => a.sortOrder - b.sortOrder)
    .map((u) => ({ title: u.title, description: u.description }));

  const gallery = [...row.gallery].sort((a, b) => a.sortOrder - b.sortOrder).map((g) => g.src);

  return {
    slug: row.slug,
    title: row.title,
    summary: row.summary,
    image: row.image,
    icon: row.icon as Service["icon"],
    overview: row.overview,
    sections,
    gallery,
    uses:
      useItems.length > 0
        ? {
            intro: row.usesIntro ?? "",
            items: useItems,
            outro: row.usesOutro ?? "",
          }
        : undefined,
  };
}

export type {
  AboutContent,
  ContactContent,
  GalleryContent,
  HomeContent,
  ServicesPageContent,
  SiteSettings,
};
