"use server";

import { revalidatePath } from "next/cache";
import { auth } from "@/auth";
import { prisma } from "@/lib/db";

async function requireAdmin() {
  const session = await auth();
  if (!session?.user) throw new Error("Unauthorized");
}

export async function markInquiryRead(id: string) {
  await requireAdmin();
  await prisma.contactInquiry.update({ where: { id }, data: { read: true } });
  revalidatePath("/admin");
  revalidatePath("/admin/inquiries");
}

export async function deleteInquiry(id: string) {
  await requireAdmin();
  await prisma.contactInquiry.delete({ where: { id } });
  revalidatePath("/admin");
  revalidatePath("/admin/inquiries");
}
