import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Service } from "@/content/types";
import { Icon } from "@/components/ui/icon";

export function ServiceCard({ service, showSummary = false }: { service: Service; showSummary?: boolean }) {
  return (
    <Link
      href={`/services/${service.slug}`}
      className="group relative block h-full overflow-hidden rounded-2xl bg-white shadow-lg shadow-navy-900/5 ring-1 ring-navy-900/5 transition duration-500 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-navy-900/15"
    >
      <div className="relative h-52 overflow-hidden">
        <Image
          src={service.image}
          alt={service.title}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950/60 via-transparent to-transparent opacity-0 transition duration-500 group-hover:opacity-100" />
        {!showSummary && (
          <p className="absolute inset-x-5 bottom-4 translate-y-3 text-sm text-white opacity-0 transition duration-500 group-hover:translate-y-0 group-hover:opacity-100">
            {service.summary}
          </p>
        )}
      </div>
      <div className="relative px-5 py-4">
        <div className="flex items-center gap-4">
          <span className="-mt-10 grid size-12 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-brand-500 to-brand-400 text-white shadow-lg shadow-brand-500/40 ring-4 ring-white transition duration-500 group-hover:rotate-[-8deg]">
            <Icon name={service.icon} className="size-5" />
          </span>
          <h3 className="flex-1 font-display font-semibold text-navy-900">{service.title}</h3>
          <ArrowRight className="size-5 text-brand-500 transition-transform duration-300 group-hover:translate-x-1" />
        </div>
        {showSummary && <p className="mt-3 text-sm leading-relaxed text-navy-900/65">{service.summary}</p>}
        <span className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-brand-500 to-brand-400 transition-transform duration-500 group-hover:scale-x-100" />
      </div>
    </Link>
  );
}
