import { redirect } from "next/navigation";
import { auth, signIn } from "@/auth";
import { Logo } from "@/components/site/logo";
import { Button, Card, Field, Input } from "@/components/admin/ui";

export const metadata = { title: "Admin Login | Lee Enterprises" };

export default async function AdminLoginPage({
  searchParams,
}: {
  searchParams: Promise<{ callbackUrl?: string; error?: string }>;
}) {
  const session = await auth();
  if (session?.user) redirect("/admin");

  const { callbackUrl, error } = await searchParams;

  async function login(formData: FormData) {
    "use server";
    const email = String(formData.get("email") ?? "");
    const password = String(formData.get("password") ?? "");
    try {
      await signIn("credentials", {
        email,
        password,
        redirectTo: callbackUrl || "/admin",
      });
    } catch (e) {
      // Auth.js throws NEXT_REDIRECT on success; rethrow those
      if (typeof e === "object" && e && "digest" in e && String((e as { digest?: string }).digest).startsWith("NEXT_REDIRECT")) {
        throw e;
      }
      redirect(`/admin/login?error=CredentialsSignin${callbackUrl ? `&callbackUrl=${encodeURIComponent(callbackUrl)}` : ""}`);
    }
  }

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 py-16">
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_20%,#173b7a_0%,#0a1f47_45%,#061430_100%)]" />
      <div aria-hidden className="bg-diagonal absolute inset-0 text-white/[0.04]" />
      <Card className="relative w-full max-w-md border-0 shadow-2xl">
        <div className="mb-8 flex flex-col items-center text-center">
          <Logo tone="dark" />
          <h1 className="mt-6 font-display text-2xl font-bold text-navy-900">Admin Dashboard</h1>
          <p className="mt-2 text-sm text-navy-900/60">Sign in to manage site content</p>
        </div>
        {error && (
          <p className="mb-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700" role="alert">
            Invalid email or password.
          </p>
        )}
        <form action={login} className="space-y-4">
          <Field label="Email" htmlFor="email">
            <Input id="email" name="email" type="email" autoComplete="email" required placeholder="admin@leeenterprises.co.in" />
          </Field>
          <Field label="Password" htmlFor="password">
            <Input id="password" name="password" type="password" autoComplete="current-password" required />
          </Field>
          <Button type="submit" className="w-full">
            Sign in
          </Button>
        </form>
      </Card>
    </div>
  );
}
