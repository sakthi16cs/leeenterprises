"use server";

import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { prisma } from "@/lib/db";
import { revalidateServices } from "@/lib/revalidate";
import { saveUploadedImage, slugify } from "@/lib/uploads";

async function requireAdmin() {
  const session = await auth();
  if (!session?.user) throw new Error("Unauthorized");
  return session;
}

function parseSections(raw: string) {
  try {
    const data = JSON.parse(raw) as { icon: string; title: string; body: string }[];
    return Array.isArray(data) ? data.filter((s) => s.title?.trim() && s.body?.trim()) : [];
  } catch {
    return [];
  }
}

function parseUses(raw: string) {
  try {
    const data = JSON.parse(raw) as { title: string; description: string }[];
    return Array.isArray(data) ? data.filter((u) => u.title?.trim() && u.description?.trim()) : [];
  } catch {
    return [];
  }
}

function parseGallery(raw: string) {
  try {
    const data = JSON.parse(raw) as string[];
    return Array.isArray(data) ? data.filter(Boolean) : [];
  } catch {
    return [];
  }
}

export async function createService(formData: FormData) {
  await requireAdmin();

  const title = String(formData.get("title") ?? "").trim();
  if (!title) throw new Error("Title is required");

  let slug = String(formData.get("slug") ?? "").trim() || slugify(title);
  slug = slugify(slug);

  const existing = await prisma.service.findUnique({ where: { slug } });
  if (existing) throw new Error("Slug already exists");

  let image = String(formData.get("image") ?? "").trim();
  const file = formData.get("imageFile");
  if (file instanceof File && file.size > 0) {
    image = (await saveUploadedImage(file, "services")).src;
  }
  if (!image) image = "/images/svc-maintenance.jpg";

  const sections = parseSections(String(formData.get("sectionsJson") ?? "[]"));
  const uses = parseUses(String(formData.get("usesJson") ?? "[]"));
  const gallery = parseGallery(String(formData.get("galleryJson") ?? "[]"));
  const maxOrder = await prisma.service.aggregate({ _max: { sortOrder: true } });

  await prisma.service.create({
    data: {
      title,
      slug,
      summary: String(formData.get("summary") ?? "").trim(),
      image,
      icon: String(formData.get("icon") ?? "wrench"),
      overview: String(formData.get("overview") ?? "").trim(),
      usesIntro: String(formData.get("usesIntro") ?? "").trim() || null,
      usesOutro: String(formData.get("usesOutro") ?? "").trim() || null,
      published: formData.get("published") === "on",
      sortOrder: (maxOrder._max.sortOrder ?? -1) + 1,
      sections: { create: sections.map((s, i) => ({ ...s, sortOrder: i })) },
      uses: { create: uses.map((u, i) => ({ ...u, sortOrder: i })) },
      gallery: { create: gallery.map((src, i) => ({ src, sortOrder: i })) },
    },
  });

  revalidateServices(slug);
  redirect("/admin/services");
}

export async function updateService(id: string, formData: FormData) {
  await requireAdmin();

  const current = await prisma.service.findUniqueOrThrow({ where: { id } });
  const title = String(formData.get("title") ?? "").trim();
  let slug = String(formData.get("slug") ?? "").trim() || slugify(title);
  slug = slugify(slug);

  const clash = await prisma.service.findFirst({ where: { slug, NOT: { id } } });
  if (clash) throw new Error("Slug already exists");

  let image = String(formData.get("image") ?? "").trim() || current.image;
  const file = formData.get("imageFile");
  if (file instanceof File && file.size > 0) {
    image = (await saveUploadedImage(file, "services")).src;
  }

  const sections = parseSections(String(formData.get("sectionsJson") ?? "[]"));
  const uses = parseUses(String(formData.get("usesJson") ?? "[]"));
  const gallery = parseGallery(String(formData.get("galleryJson") ?? "[]"));

  await prisma.$transaction([
    prisma.serviceSection.deleteMany({ where: { serviceId: id } }),
    prisma.serviceUse.deleteMany({ where: { serviceId: id } }),
    prisma.serviceGallery.deleteMany({ where: { serviceId: id } }),
    prisma.service.update({
      where: { id },
      data: {
        title,
        slug,
        summary: String(formData.get("summary") ?? "").trim(),
        image,
        icon: String(formData.get("icon") ?? "wrench"),
        overview: String(formData.get("overview") ?? "").trim(),
        usesIntro: String(formData.get("usesIntro") ?? "").trim() || null,
        usesOutro: String(formData.get("usesOutro") ?? "").trim() || null,
        published: formData.get("published") === "on",
        sections: { create: sections.map((s, i) => ({ ...s, sortOrder: i })) },
        uses: { create: uses.map((u, i) => ({ ...u, sortOrder: i })) },
        gallery: { create: gallery.map((src, i) => ({ src, sortOrder: i })) },
      },
    }),
  ]);

  revalidateServices(current.slug, id);
  revalidateServices(slug, id);
  redirect("/admin/services");
}

export async function deleteService(id: string) {
  await requireAdmin();
  const service = await prisma.service.findUniqueOrThrow({ where: { id } });
  await prisma.service.delete({ where: { id } });
  revalidateServices(service.slug, id);
  redirect("/admin/services");
}
