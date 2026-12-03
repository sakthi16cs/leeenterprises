import Link from "next/link";
import { ImageIcon, Mail, Wrench } from "lucide-react";
import { Card, PageHeader } from "@/components/admin/ui";
import { prisma } from "@/lib/db";

export const metadata = { title: "Dashboard | Lee Admin" };

export default async function AdminDashboardPage() {
  const [serviceCount, galleryCount, unreadInquiries, recentInquiries] = await Promise.all([
    prisma.service.count(),
    prisma.galleryImage.count(),
    prisma.contactInquiry.count({ where: { read: false } }),
    prisma.contactInquiry.findMany({ orderBy: { createdAt: "desc" }, take: 5 }),
  ]);

  const stats = [
    { label: "Services", value: serviceCount, href: "/admin/services", icon: Wrench },
    { label: "Gallery images", value: galleryCount, href: "/admin/gallery", icon: ImageIcon },
    { label: "Unread inquiries", value: unreadInquiries, href: "/admin/inquiries", icon: Mail },
  ];

  return (
    <div>
      <PageHeader title="Dashboard" description="Manage Lee Enterprises website content." />
      <div className="grid gap-4 sm:grid-cols-3">
        {stats.map(({ label, value, href, icon: Icon }) => (
          <Link key={href} href={href}>
            <Card className="transition hover:border-brand-500/40 hover:shadow-md">
              <div className="flex items-center justify-between">
                <p className="text-sm text-navy-900/60">{label}</p>
                <span className="grid size-9 place-items-center rounded-lg bg-brand-500/10 text-brand-600">
                  <Icon className="size-4" aria-hidden />
                </span>
              </div>
              <p className="mt-3 font-display text-3xl font-bold text-navy-900">{value}</p>
            </Card>
          </Link>
        ))}
      </div>

      <Card className="mt-8">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-display text-lg font-semibold text-navy-900">Recent inquiries</h2>
          <Link href="/admin/inquiries" className="text-sm font-medium text-brand-600 hover:underline">
            View all
          </Link>
        </div>
        {recentInquiries.length === 0 ? (
          <p className="text-sm text-navy-900/50">No inquiries yet.</p>
        ) : (
          <ul className="divide-y divide-navy-900/8">
            {recentInquiries.map((item) => (
              <li key={item.id} className="flex items-start justify-between gap-4 py-3">
                <div className="min-w-0">
                  <p className="truncate font-medium text-navy-900">
                    {!item.read && <span className="mr-2 inline-block size-2 rounded-full bg-brand-500" aria-label="Unread" />}
                    {item.name}
                  </p>
                  <p className="truncate text-sm text-navy-900/55">{item.message}</p>
                </div>
                <time className="shrink-0 text-xs text-navy-900/45">{item.createdAt.toLocaleDateString("en-IN")}</time>
              </li>
            ))}
          </ul>
        )}
      </Card>
    </div>
  );
}
