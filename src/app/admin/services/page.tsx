import Image from "next/image";
import Link from "next/link";
import { Plus } from "lucide-react";
import { deleteService } from "@/app/admin/actions/services";
import { Button, Card, PageHeader } from "@/components/admin/ui";
import { prisma } from "@/lib/db";

export const metadata = { title: "Services | Lee Admin" };

export default async function AdminServicesPage() {
  const services = await prisma.service.findMany({ orderBy: { sortOrder: "asc" } });

  return (
    <div>
      <PageHeader
        title="Services"
        description="Create and edit FRP services shown on the public site."
        actions={
          <Link href="/admin/services/new">
            <Button>
              <Plus className="size-4" /> New service
            </Button>
          </Link>
        }
      />

      <Card className="overflow-hidden p-0">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-navy-900/8 bg-mist/60 text-xs uppercase tracking-wide text-navy-900/55">
            <tr>
              <th className="px-4 py-3 font-semibold">Service</th>
              <th className="hidden px-4 py-3 font-semibold md:table-cell">Slug</th>
              <th className="px-4 py-3 font-semibold">Status</th>
              <th className="px-4 py-3 font-semibold text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-navy-900/8">
            {services.map((s) => (
              <tr key={s.id}>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <span className="relative size-12 shrink-0 overflow-hidden rounded-lg bg-mist">
                      <Image src={s.image} alt="" fill className="object-cover" sizes="48px" />
                    </span>
                    <div>
                      <p className="font-medium text-navy-900">{s.title}</p>
                      <p className="line-clamp-1 text-xs text-navy-900/50">{s.summary}</p>
                    </div>
                  </div>
                </td>
                <td className="hidden px-4 py-3 text-navy-900/60 md:table-cell">{s.slug}</td>
                <td className="px-4 py-3">
                  <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${s.published ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-700"}`}>
                    {s.published ? "Published" : "Draft"}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <div className="flex justify-end gap-2">
                    <Link href={`/admin/services/${s.id}`}>
                      <Button variant="ghost" size="sm">
                        Edit
                      </Button>
                    </Link>
                    <form action={deleteService.bind(null, s.id)}>
                      <Button type="submit" variant="danger" size="sm">
                        Delete
                      </Button>
                    </form>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
}
