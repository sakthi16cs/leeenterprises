import {
  Award,
  BadgeCheck,
  ClipboardList,
  Clock,
  Eye,
  Hammer,
  Factory,
  Repeat,
  Target,
  HardHat,
  Handshake,
  Layers,
  Package,
  PaintRoller,
  Settings,
  ShieldCheck,
  Trophy,
  Users,
  Wrench,
} from "lucide-react";
import type { ComponentType, SVGProps } from "react";
import type { Company, IconName } from "@/content/types";

const icons: Record<IconName, ComponentType<SVGProps<SVGSVGElement>>> = {
  wrench: Wrench,
  layers: Layers,
  "paint-roller": PaintRoller,
  "hard-hat": HardHat,
  factory: Factory,
  package: Package,
  "shield-check": ShieldCheck,
  settings: Settings,
  handshake: Handshake,
  trophy: Trophy,
  users: Users,
  eye: Eye,
  target: Target,
  award: Award,
  repeat: Repeat,
  clipboard: ClipboardList,
  "badge-check": BadgeCheck,
  hammer: Hammer,
  clock: Clock,
};

export function Icon({ name, className }: { name: IconName; className?: string }) {
  const Component = icons[name];
  return <Component className={className} aria-hidden />;
}

const socialPaths: Record<Company["socials"][number]["platform"], string> = {
  linkedin:
    "M6.5 8.5h-3V20h3V8.5ZM5 3.5a1.75 1.75 0 1 0 0 3.5 1.75 1.75 0 0 0 0-3.5Zm15.5 9.8c0-3-1.6-5-4.3-5-1.4 0-2.4.7-2.9 1.5V8.5h-3V20h3v-6c0-1.5.8-2.5 2.1-2.5s2 .9 2 2.5v6h3.1v-6.7Z",
  youtube:
    "M21.6 7.2a2.6 2.6 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4a2.6 2.6 0 0 0-1.8 1.8A27 27 0 0 0 2 12a27 27 0 0 0 .4 4.8 2.6 2.6 0 0 0 1.8 1.8c1.6.4 7.8.4 7.8.4s6.2 0 7.8-.4a2.6 2.6 0 0 0 1.8-1.8A27 27 0 0 0 22 12a27 27 0 0 0-.4-4.8ZM10 15V9l5.2 3L10 15Z",
  facebook:
    "M14 8h2.5V4.5H14c-2.5 0-4 1.6-4 4V11H7.5v3.5H10V21h3.5v-6.5H16l.5-3.5h-3V8.8c0-.5.3-.8.5-.8Z",
};

export function SocialIcon({
  platform,
  className,
}: {
  platform: Company["socials"][number]["platform"];
  className?: string;
}) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d={socialPaths[platform]} />
    </svg>
  );
}
