"use server";

import { auth } from "@/auth";
import { prisma } from "@/lib/db";
import { revalidatePublicContent } from "@/lib/revalidate";

const PAGE_KEYS = ["home", "about", "contact", "services-page"] as const;
export type PageKey = (typeof PAGE_KEYS)[number];

const revalidateMap: Record<PageKey, { tags: string[]; paths: string[] }> = {
  home: { tags: ["page-home"], paths: ["/", "/admin/pages/home"] },
  about: { tags: ["page-about"], paths: ["/about", "/admin/pages/about"] },
  contact: { tags: ["page-contact"], paths: ["/contact", "/admin/pages/contact"] },
  "services-page": { tags: ["page-services"], paths: ["/services", "/admin/pages/services-page"] },
};

async function requireAdmin() {
  const session = await auth();
  if (!session?.user) throw new Error("Unauthorized");
}

export async function updatePageContent(key: PageKey, formData: FormData) {
  await requireAdmin();
  if (!PAGE_KEYS.includes(key)) throw new Error("Invalid page key");

  const raw = String(formData.get("json") ?? "");
  JSON.parse(raw); // validate

  await prisma.pageContent.update({
    where: { key },
    data: { data: raw },
  });

  const map = revalidateMap[key];
  revalidatePublicContent(map.tags, map.paths);
}
