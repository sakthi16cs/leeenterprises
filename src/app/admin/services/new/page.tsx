import { createService } from "@/app/admin/actions/services";
import { ServiceForm } from "@/components/admin/service-form";
import { Card, PageHeader } from "@/components/admin/ui";

export const metadata = { title: "New Service | Lee Admin" };

export default function NewServicePage() {
  return (
    <div>
      <PageHeader title="New service" description="Add a service that will appear on the public site." />
      <Card>
        <ServiceForm action={createService} submitLabel="Create service" />
      </Card>
    </div>
  );
}
