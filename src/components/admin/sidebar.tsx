"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  FileText,
  ImageIcon,
  LayoutDashboard,
  LogOut,
  Mail,
  Menu,
  Settings,
  Wrench,
  X,
} from "lucide-react";
import { useState } from "react";
import { logout } from "@/app/admin/actions/auth";
import { Logo } from "@/components/site/logo";
import { cn } from "@/components/admin/ui";

const links = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard, exact: true },
  { href: "/admin/services", label: "Services", icon: Wrench },
  { href: "/admin/gallery", label: "Gallery", icon: ImageIcon },
  { href: "/admin/pages", label: "Pages", icon: FileText },
  { href: "/admin/settings", label: "Settings", icon: Settings },
  { href: "/admin/inquiries", label: "Inquiries", icon: Mail },
];

export function AdminSidebar({ userName }: { userName: string }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const nav = (
    <nav className="flex flex-1 flex-col gap-1 p-3">
      {links.map(({ href, label, icon: Icon, exact }) => {
        const active = exact ? pathname === href : pathname === href || pathname.startsWith(`${href}/`);
        return (
          <Link
            key={href}
            href={href}
            onClick={() => setOpen(false)}
            className={cn(
              "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition",
              active ? "bg-brand-500 text-white shadow-md shadow-brand-500/25" : "text-white/70 hover:bg-white/10 hover:text-white",
            )}
          >
            <Icon className="size-4" aria-hidden />
            {label}
          </Link>
        );
      })}
    </nav>
  );

  return (
    <>
      <div className="flex items-center justify-between border-b border-navy-900/10 bg-white px-4 py-3 lg:hidden">
        <Logo tone="dark" />
        <button type="button" onClick={() => setOpen(true)} className="grid size-10 place-items-center rounded-full bg-navy-900 text-white" aria-label="Open menu">
          <Menu className="size-5" />
        </button>
      </div>

      {open && <button type="button" aria-label="Close menu" className="fixed inset-0 z-40 bg-navy-950/50 lg:hidden" onClick={() => setOpen(false)} />}

      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex w-64 flex-col bg-navy-950 text-white transition-transform lg:static lg:translate-x-0",
          open ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-5">
          <Logo tone="light" />
          <button type="button" className="grid size-8 place-items-center rounded-full bg-white/10 lg:hidden" onClick={() => setOpen(false)} aria-label="Close">
            <X className="size-4" />
          </button>
        </div>
        {nav}
        <div className="border-t border-white/10 p-4">
          <p className="truncate text-xs text-white/50">{userName}</p>
          <form action={logout} className="mt-3">
            <button type="submit" className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-sm text-white/70 transition hover:bg-white/10 hover:text-white">
              <LogOut className="size-4" aria-hidden />
              Sign out
            </button>
          </form>
          <Link href="/" className="mt-2 block px-3 text-xs text-brand-400 hover:underline">
            View site →
          </Link>
        </div>
      </aside>
    </>
  );
}
