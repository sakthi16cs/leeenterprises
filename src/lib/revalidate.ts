import { revalidatePath, revalidateTag } from "next/cache";

export function revalidatePublicContent(tags: string[] = [], paths: string[] = []) {
  for (const tag of tags) {
    revalidateTag(tag, "max");
  }
  for (const path of paths) {
    revalidatePath(path);
  }
}

export function revalidateServices(slug?: string, adminServiceId?: string) {
  const tags = ["services"];
  if (slug) tags.push(`service-${slug}`);
  const paths = ["/", "/services", "/admin/services", ...(slug ? [`/services/${slug}`] : [])];
  if (adminServiceId) paths.push(`/admin/services/${adminServiceId}`);
  revalidatePublicContent(tags, paths);
}
