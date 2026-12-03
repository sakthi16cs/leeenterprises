import { PrismaClient } from "@prisma/client";
import { hash } from "bcryptjs";
import { aboutContent } from "../src/content/about";
import { contactContent } from "../src/content/contact";
import { galleryContent } from "../src/content/gallery";
import { homeContent, siteSettings } from "../src/content/home";
import { services, servicesPage } from "../src/content/services";

const prisma = new PrismaClient();

async function main() {
  const email = process.env.ADMIN_EMAIL ?? "admin@leeenterprises.co.in";
  const password = process.env.ADMIN_PASSWORD ?? "LeeAdmin@2026";
  const name = process.env.ADMIN_NAME ?? "Lee Admin";

  await prisma.user.upsert({
    where: { email },
    update: {},
    create: {
      email,
      name,
      passwordHash: await hash(password, 12),
    },
  });

  await prisma.siteSettings.upsert({
    where: { id: "default" },
    update: { data: JSON.stringify(siteSettings) },
    create: { id: "default", data: JSON.stringify(siteSettings) },
  });

  const pages: Record<string, unknown> = {
    home: homeContent,
    about: aboutContent,
    contact: contactContent,
    "services-page": servicesPage,
    "gallery-meta": {
      hero: galleryContent.hero,
      eyebrow: galleryContent.eyebrow,
      title: galleryContent.title,
      subtitle: galleryContent.subtitle,
      pageSize: galleryContent.pageSize,
    },
  };

  for (const [key, data] of Object.entries(pages)) {
    await prisma.pageContent.upsert({
      where: { key },
      update: { data: JSON.stringify(data) },
      create: { key, data: JSON.stringify(data) },
    });
  }

  await prisma.serviceGallery.deleteMany();
  await prisma.serviceUse.deleteMany();
  await prisma.serviceSection.deleteMany();
  await prisma.service.deleteMany();

  for (const [index, service] of services.entries()) {
    await prisma.service.create({
      data: {
        slug: service.slug,
        title: service.title,
        summary: service.summary,
        image: service.image,
        icon: service.icon,
        overview: service.overview,
        usesIntro: service.uses?.intro ?? null,
        usesOutro: service.uses?.outro ?? null,
        sortOrder: index,
        published: true,
        sections: {
          create: service.sections.map((s, i) => ({
            icon: s.icon,
            title: s.title,
            body: s.body,
            sortOrder: i,
          })),
        },
        uses: {
          create: (service.uses?.items ?? []).map((u, i) => ({
            title: u.title,
            description: u.description,
            sortOrder: i,
          })),
        },
        gallery: {
          create: service.gallery.map((src, i) => ({
            src,
            sortOrder: i,
          })),
        },
      },
    });
  }

  await prisma.galleryImage.deleteMany();
  await prisma.galleryImage.createMany({
    data: galleryContent.images.map((img, i) => ({
      src: img.src,
      alt: img.alt,
      width: img.width,
      height: img.height,
      sortOrder: i,
    })),
  });

  console.log(`Seeded admin ${email}, ${services.length} services, ${galleryContent.images.length} gallery images.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
