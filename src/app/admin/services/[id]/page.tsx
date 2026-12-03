import { notFound } from "next/navigation";
import { updateService } from "@/app/admin/actions/services";
import { ServiceForm } from "@/components/admin/service-form";
import { Card, PageHeader } from "@/components/admin/ui";
import { prisma } from "@/lib/db";

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props) {
  const service = await prisma.service.findUnique({ where: { id: (await params).id } });
  return { title: service ? `Edit ${service.title} | Lee Admin` : "Edit Service" };
}

export default async function EditServicePage({ params }: Props) {
  const service = await prisma.service.findUnique({
    where: { id: (await params).id },
    include: { sections: { orderBy: { sortOrder: "asc" } }, uses: { orderBy: { sortOrder: "asc" } }, gallery: { orderBy: { sortOrder: "asc" } } },
  });
  if (!service) notFound();

  const action = updateService.bind(null, service.id);

  return (
    <div>
      <PageHeader title={`Edit ${service.title}`} description="Changes publish to the live site after save." />
      <Card>
        <ServiceForm
          key={`${service.id}-${service.updatedAt.getTime()}`}
          action={action}
          submitLabel="Save changes"
          initial={{
            title: service.title,
            slug: service.slug,
            summary: service.summary,
            image: service.image,
            icon: service.icon,
            overview: service.overview,
            usesIntro: service.usesIntro ?? "",
            usesOutro: service.usesOutro ?? "",
            published: service.published,
            sections: service.sections.map((s) => ({ icon: s.icon, title: s.title, body: s.body })),
            uses: service.uses.map((u) => ({ title: u.title, description: u.description })),
            gallery: service.gallery.map((g) => g.src),
          }}
        />
      </Card>
    </div>
  );
}
