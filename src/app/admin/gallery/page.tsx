import Image from "next/image";
import { deleteGalleryImage, updateGalleryImage, uploadGalleryImages } from "@/app/admin/actions/gallery";
import { GalleryMetaForm } from "@/components/admin/gallery-meta-form";
import { Button, Card, Field, Input, PageHeader } from "@/components/admin/ui";
import { prisma } from "@/lib/db";
import { parseJson } from "@/lib/mappers";

export const metadata = { title: "Gallery | Lee Admin" };

export default async function AdminGalleryPage() {
  const [metaRow, images] = await Promise.all([
    prisma.pageContent.findUniqueOrThrow({ where: { key: "gallery-meta" } }),
    prisma.galleryImage.findMany({ orderBy: { sortOrder: "asc" } }),
  ]);
  const meta = parseJson<{
    hero: { title: string; subtitle: string; image: string };
    eyebrow: string;
    title: string;
    subtitle: string;
    pageSize: number;
  }>(metaRow.data);

  return (
    <div className="space-y-8">
      <PageHeader title="Gallery" description="Upload and manage portfolio images." />

      <Card>
        <h2 className="mb-4 font-display text-lg font-semibold text-navy-900">Page copy</h2>
        <GalleryMetaForm key={metaRow.updatedAt.getTime()} initial={meta} />
      </Card>

      <Card>
        <h2 className="mb-4 font-display text-lg font-semibold text-navy-900">Upload images</h2>
        <form action={uploadGalleryImages} className="flex flex-wrap items-end gap-3">
          <Field label="Select files" htmlFor="files">
            <Input id="files" name="files" type="file" accept="image/*" multiple required />
          </Field>
          <Button type="submit">Upload</Button>
        </form>
      </Card>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {images.map((img) => (
          <Card key={img.id} className="overflow-hidden p-0">
            <div className="relative aspect-[4/3] bg-mist">
              <Image src={img.src} alt={img.alt} fill className="object-cover" sizes="300px" />
            </div>
            <div className="space-y-3 p-4">
              <form action={updateGalleryImage.bind(null, img.id)} className="space-y-2">
                <Field label="Alt text">
                  <Input name="alt" defaultValue={img.alt} />
                </Field>
                <div className="grid grid-cols-2 gap-2">
                  <Field label="Width">
                    <Input name="width" type="number" defaultValue={img.width} />
                  </Field>
                  <Field label="Height">
                    <Input name="height" type="number" defaultValue={img.height} />
                  </Field>
                </div>
                <Button type="submit" size="sm" variant="secondary">
                  Save
                </Button>
              </form>
              <form action={deleteGalleryImage.bind(null, img.id)}>
                <Button type="submit" size="sm" variant="danger">
                  Delete
                </Button>
              </form>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
