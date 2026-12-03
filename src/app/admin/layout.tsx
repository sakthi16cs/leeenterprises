import { auth } from "@/auth";
import { AdminSidebar } from "@/components/admin/sidebar";

export const instant = false;

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await auth();

  if (!session?.user) {
    return <div className="min-h-screen bg-mist">{children}</div>;
  }

  return (
    <div className="flex min-h-screen bg-mist">
      <AdminSidebar userName={session.user.name ?? session.user.email ?? "Admin"} />
      <div className="flex min-w-0 flex-1 flex-col">
        <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">{children}</main>
      </div>
    </div>
  );
}
