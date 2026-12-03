"use server";

import { auth } from "@/auth";
import { saveUploadedImage } from "@/lib/uploads";

export async function uploadMedia(formData: FormData) {
  const session = await auth();
  if (!session?.user) throw new Error("Unauthorized");

  const file = formData.get("file");
  if (!(file instanceof File) || file.size === 0) throw new Error("No file selected");

  const folderRaw = String(formData.get("folder") ?? "media").replace(/[^a-z0-9-_]/gi, "");
  const folder = folderRaw || "media";

  return saveUploadedImage(file, folder);
}
