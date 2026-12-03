import { cacheLife, cacheTag } from "next/cache";
import type {
  AboutContent,
  ContactContent,
  GalleryContent,
  HomeContent,
  Service,
  ServicesPageContent,
  SiteSettings,
} from "@/content/types";
import { prisma } from "@/lib/db";
import { mapService, parseJson } from "@/lib/mappers";

const serviceInclude = {
  sections: true,
  uses: true,
  gallery: true,
} as const;

export async function getSiteSettings(): Promise<SiteSettings> {
  "use cache";
  cacheTag("site-settings");
  cacheLife("max");
  const row = await prisma.siteSettings.findUniqueOrThrow({ where: { id: "default" } });
  return parseJson<SiteSettings>(row.data);
}

export async function getHomeContent(): Promise<HomeContent> {
  "use cache";
  cacheTag("page-home");
  cacheLife("max");
  const row = await prisma.pageContent.findUniqueOrThrow({ where: { key: "home" } });
  return parseJson<HomeContent>(row.data);
}

export async function getAboutContent(): Promise<AboutContent> {
  "use cache";
  cacheTag("page-about");
  cacheLife("max");
  const row = await prisma.pageContent.findUniqueOrThrow({ where: { key: "about" } });
  return parseJson<AboutContent>(row.data);
}

export async function getServices(): Promise<Service[]> {
  "use cache";
  cacheTag("services");
  cacheLife("max");
  const rows = await prisma.service.findMany({
    where: { published: true },
    include: serviceInclude,
    orderBy: { sortOrder: "asc" },
  });
  return rows.map(mapService);
}

export async function getService(slug: string): Promise<Service | undefined> {
  "use cache";
  cacheTag("services");
  cacheTag(`service-${slug}`);
  cacheLife("max");
  const row = await prisma.service.findFirst({
    where: { slug, published: true },
    include: serviceInclude,
  });
  return row ? mapService(row) : undefined;
}

export async function getServicesPage(): Promise<ServicesPageContent> {
  "use cache";
  cacheTag("page-services");
  cacheLife("max");
  const row = await prisma.pageContent.findUniqueOrThrow({ where: { key: "services-page" } });
  return parseJson<ServicesPageContent>(row.data);
}

export async function getGallery(): Promise<GalleryContent> {
  "use cache";
  cacheTag("gallery");
  cacheLife("max");
  const [meta, images] = await Promise.all([
    prisma.pageContent.findUniqueOrThrow({ where: { key: "gallery-meta" } }),
    prisma.galleryImage.findMany({ orderBy: { sortOrder: "asc" } }),
  ]);
  const page = parseJson<Omit<GalleryContent, "images">>(meta.data);
  return {
    ...page,
    images: images.map((img) => ({
      src: img.src,
      alt: img.alt,
      width: img.width,
      height: img.height,
    })),
  };
}

export async function getContactContent(): Promise<ContactContent> {
  "use cache";
  cacheTag("page-contact");
  cacheLife("max");
  const row = await prisma.pageContent.findUniqueOrThrow({ where: { key: "contact" } });
  return parseJson<ContactContent>(row.data);
}
