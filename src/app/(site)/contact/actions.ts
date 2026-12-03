"use server";

import { prisma } from "@/lib/db";

export type ContactFormState = {
  status: "idle" | "success" | "error";
  errors?: Partial<Record<"name" | "email" | "phone" | "message", string>>;
  values?: Record<string, string>;
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phonePattern = /^[+\d][\d\s-]{7,15}$/;

export async function submitContact(_prev: ContactFormState, formData: FormData): Promise<ContactFormState> {
  const field = (key: string) => String(formData.get(key) ?? "").trim().slice(0, 2000);
  const values = {
    name: field("name"),
    email: field("email"),
    phone: field("phone"),
    service: field("service"),
    message: field("message"),
  };

  const errors: ContactFormState["errors"] = {};
  if (values.name.length < 2) errors.name = "Please enter your name.";
  if (!emailPattern.test(values.email)) errors.email = "Please enter a valid email address.";
  if (!phonePattern.test(values.phone)) errors.phone = "Please enter a valid phone number.";
  if (values.message.length < 10) errors.message = "Please tell us a little more (at least 10 characters).";

  if (Object.keys(errors).length > 0) return { status: "error", errors, values };

  await prisma.contactInquiry.create({
    data: {
      name: values.name,
      email: values.email,
      phone: values.phone,
      service: values.service || null,
      message: values.message,
    },
  });

  return { status: "success" };
}
