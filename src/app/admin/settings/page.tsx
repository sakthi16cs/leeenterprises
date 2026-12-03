import { updateSiteSettings } from "@/app/admin/actions/settings";
import { SettingsForm } from "@/components/admin/settings-form";
import { Card, PageHeader } from "@/components/admin/ui";
import type { SiteSettings } from "@/content/types";
import { prisma } from "@/lib/db";
import { parseJson } from "@/lib/mappers";

export const metadata = { title: "Settings | Lee Admin" };

export default async function AdminSettingsPage() {
  const row = await prisma.siteSettings.findUniqueOrThrow({ where: { id: "default" } });
  const settings = parseJson<SiteSettings>(row.data);

  return (
    <div>
      <PageHeader title="Site settings" description="Company details, navigation and contact info used across the site." />
      <Card>
        <SettingsForm key={row.updatedAt.getTime()} action={updateSiteSettings} initial={settings} />
      </Card>
    </div>
  );
}
