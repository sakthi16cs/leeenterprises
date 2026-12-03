"use server";

import { auth } from "@/auth";
import type { SiteSettings } from "@/content/types";
import { prisma } from "@/lib/db";
import { revalidatePublicContent } from "@/lib/revalidate";

async function requireAdmin() {
  const session = await auth();
  if (!session?.user) throw new Error("Unauthorized");
}

export async function updateSiteSettings(formData: FormData) {
  await requireAdmin();

  const phones = String(formData.get("phones") ?? "")
    .split("\n")
    .map((p) => p.trim())
    .filter(Boolean);
  const emails = String(formData.get("emails") ?? "")
    .split("\n")
    .map((e) => e.trim())
    .filter(Boolean);

  const socials = (["linkedin", "youtube", "facebook"] as const).map((platform) => ({
    platform,
    href: String(formData.get(`social_${platform}`) ?? "#").trim() || "#",
  }));

  const navRaw = String(formData.get("navJson") ?? "[]");
  let nav: SiteSettings["nav"] = [];
  try {
    nav = JSON.parse(navRaw);
  } catch {
    nav = [];
  }

  const settings: SiteSettings = {
    company: {
      name: String(formData.get("name") ?? "").trim(),
      tagline: String(formData.get("tagline") ?? "").trim(),
      about: String(formData.get("about") ?? "").trim(),
      phones,
      emails,
      address: String(formData.get("address") ?? "").trim(),
      hours: String(formData.get("hours") ?? "").trim(),
      socials,
    },
    nav,
    quoteCta: {
      label: String(formData.get("quoteLabel") ?? "Get a Quote").trim(),
      href: String(formData.get("quoteHref") ?? "/contact").trim(),
    },
  };

  await prisma.siteSettings.update({
    where: { id: "default" },
    data: { data: JSON.stringify(settings) },
  });

  revalidatePublicContent(
    ["site-settings"],
    ["/", "/contact", "/about", "/services", "/gallery", "/admin/settings"],
  );
}
