export type IconName =
  | "wrench"
  | "layers"
  | "paint-roller"
  | "hard-hat"
  | "factory"
  | "package"
  | "shield-check"
  | "settings"
  | "handshake"
  | "trophy"
  | "users"
  | "eye"
  | "target"
  | "award"
  | "repeat"
  | "clipboard"
  | "badge-check"
  | "hammer"
  | "clock";

export type Link = { label: string; href: string };

export type Company = {
  name: string;
  tagline: string;
  about: string;
  phones: string[];
  emails: string[];
  address: string;
  hours: string;
  socials: { platform: "linkedin" | "youtube" | "facebook"; href: string }[];
};

export type SiteSettings = {
  company: Company;
  nav: Link[];
  quoteCta: Link;
};

export type Highlight = { icon: IconName; title: string; subtitle: string };

export type Stat = { icon: IconName; value: number; suffix: string; label: string };

export type ServiceSection = { icon: IconName; title: string; body: string };

export type ServiceUse = { title: string; description: string };

export type Service = {
  slug: string;
  title: string;
  summary: string;
  image: string;
  icon: IconName;
  overview: string;
  sections: ServiceSection[];
  uses?: { intro: string; items: ServiceUse[]; outro: string };
  gallery: string[];
};

export type ProcessStep = { icon: IconName; title: string; description: string };

export type ServicesPageContent = {
  hero: { title: string; subtitle: string; image: string };
  intro: { eyebrow: string; title: string; subtitle: string };
  process: { eyebrow: string; title: string; description: string; steps: ProcessStep[] };
  customCta: { title: string; description: string; button: Link };
};

export type HomeContent = {
  hero: {
    eyebrow: string;
    title: string;
    highlight: string;
    description: string;
    image: string;
    primaryCta: Link;
    secondaryCta: Link;
    highlights: Highlight[];
  };
  services: {
    eyebrow: string;
    title: string;
    subtitle: string;
    featuredCount: number;
    cta: Link;
  };
  about: {
    eyebrow: string;
    title: string;
    description: string;
    points: string[];
    images: { primary: string; secondary: string };
    cta: Link;
  };
  projects: {
    eyebrow: string;
    title: string;
    highlight: string;
    description: string;
    image: string;
    cta: Link;
    stats: Stat[];
  };
  cta: CtaContent;
};

export type CtaContent = {
  title: string;
  description: string;
  button: Link;
};

export type TeamMember = { name: string; role: string; photo?: string };

export type AboutContent = {
  hero: { title: string; subtitle: string; image: string };
  history: {
    eyebrow: string;
    title: string;
    paragraphs: string[];
    since: string;
    images: { primary: string; secondary: string };
  };
  stats: Stat[];
  director: {
    eyebrow: string;
    title: string;
    greeting: string;
    quote: string;
    paragraphs: string[];
    name: string;
    role: string;
  };
  vision: {
    eyebrow: string;
    title: string;
    statement: string;
    missionTitle: string;
    mission: string[];
  };
  expertise: {
    eyebrow: string;
    title: string;
    paragraphs: string[];
    processes: string[];
    applicationsTitle: string;
    applications: string[];
    image: string;
  };
  team: {
    eyebrow: string;
    title: string;
    subtitle: string;
    members: TeamMember[];
  };
};

export type ContactContent = {
  hero: { title: string; subtitle: string; image: string };
  help: { eyebrow: string; title: string; intro: string };
  form: { eyebrow: string; title: string; subtitle: string; submitLabel: string; successMessage: string };
  map: { title: string; embedUrl: string; directionsUrl: string };
};

export type GalleryImage = { src: string; alt: string; width: number; height: number };

export type GalleryContent = {
  hero: { title: string; subtitle: string; image: string };
  eyebrow: string;
  title: string;
  subtitle: string;
  pageSize: number;
  images: GalleryImage[];
};
