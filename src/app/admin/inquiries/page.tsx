import { deleteInquiry, markInquiryRead } from "@/app/admin/actions/inquiries";
import { Button, Card, PageHeader } from "@/components/admin/ui";
import { prisma } from "@/lib/db";

export const metadata = { title: "Inquiries | Lee Admin" };

export default async function AdminInquiriesPage() {
  const inquiries = await prisma.contactInquiry.findMany({ orderBy: { createdAt: "desc" } });

  return (
    <div>
      <PageHeader title="Contact inquiries" description="Messages submitted from the public contact form." />
      <Card className="overflow-hidden p-0">
        {inquiries.length === 0 ? (
          <p className="p-6 text-sm text-navy-900/50">No inquiries yet.</p>
        ) : (
          <ul className="divide-y divide-navy-900/8">
            {inquiries.map((item) => (
              <li key={item.id} className="p-5">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="font-medium text-navy-900">
                      {!item.read && <span className="mr-2 inline-block size-2 rounded-full bg-brand-500" />}
                      {item.name}
                    </p>
                    <p className="mt-1 text-sm text-navy-900/60">
                      <a href={`mailto:${item.email}`} className="hover:text-brand-600">
                        {item.email}
                      </a>
                      {" · "}
                      <a href={`tel:${item.phone.replace(/\s/g, "")}`} className="hover:text-brand-600">
                        {item.phone}
                      </a>
                      {item.service ? ` · ${item.service}` : ""}
                    </p>
                  </div>
                  <time className="text-xs text-navy-900/45">{item.createdAt.toLocaleString("en-IN")}</time>
                </div>
                <p className="mt-3 whitespace-pre-wrap text-sm text-navy-900/80">{item.message}</p>
                <div className="mt-4 flex gap-2">
                  {!item.read && (
                    <form action={markInquiryRead.bind(null, item.id)}>
                      <Button type="submit" size="sm" variant="secondary">
                        Mark read
                      </Button>
                    </form>
                  )}
                  <form action={deleteInquiry.bind(null, item.id)}>
                    <Button type="submit" size="sm" variant="danger">
                      Delete
                    </Button>
                  </form>
                </div>
              </li>
            ))}
          </ul>
        )}
      </Card>
    </div>
  );
}
