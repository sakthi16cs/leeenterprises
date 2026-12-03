import { notFound } from "next/navigation";
import { updatePageContent, type PageKey } from "@/app/admin/actions/pages";
import { PageContentEditor } from "@/components/admin/page-forms";
import { Card, PageHeader } from "@/components/admin/ui";
import { prisma } from "@/lib/db";

const labels: Record<PageKey, string> = {
  home: "Home",
  about: "About",
  contact: "Contact",
  "services-page": "Services listing",
};

type Props = { params: Promise<{ key: string }> };

export default async function AdminPageEditor({ params }: Props) {
  const key = (await params).key as PageKey;
  if (!labels[key]) notFound();

  const row = await prisma.pageContent.findUnique({ where: { key } });
  if (!row) notFound();

  const pretty = JSON.stringify(JSON.parse(row.data), null, 2);
  const action = updatePageContent.bind(null, key);

  return (
    <div>
      <PageHeader
        title={`Edit ${labels[key]}`}
        description="Edit the page content with forms. Image fields upload directly — no path copying needed."
      />
      <Card>
        <PageContentEditor key={row.updatedAt.getTime()} pageKey={key} initialJson={pretty} action={action} />
      </Card>
    </div>
  );
}
