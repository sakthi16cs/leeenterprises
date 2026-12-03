import Link from "next/link";
import { Card, PageHeader } from "@/components/admin/ui";

const pages = [
  { key: "home", title: "Home", description: "Hero, about teaser, projects and CTA" },
  { key: "about", title: "About", description: "History, director, vision, team" },
  { key: "contact", title: "Contact", description: "Help copy, form labels, map" },
  { key: "services-page", title: "Services listing", description: "Intro, process steps, custom CTA" },
];

export const metadata = { title: "Pages | Lee Admin" };

export default function AdminPagesIndex() {
  return (
    <div>
      <PageHeader title="Pages" description="Edit homepage, about, contact and services listing content with forms." />
      <div className="grid gap-4 sm:grid-cols-2">
        {pages.map((p) => (
          <Link key={p.key} href={`/admin/pages/${p.key}`}>
            <Card className="h-full transition hover:border-brand-500/40 hover:shadow-md">
              <h2 className="font-display text-lg font-semibold text-navy-900">{p.title}</h2>
              <p className="mt-1 text-sm text-navy-900/60">{p.description}</p>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
