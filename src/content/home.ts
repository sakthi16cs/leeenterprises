import type { HomeContent, SiteSettings } from "./types";

export const siteSettings: SiteSettings = {
  company: {
    name: "Lee Enterprises",
    tagline: "Hub for Industrial Constructions and Maintenance Solutions",
    about:
      "Lee Enterprises is committed to seeking customer delight through novel solutions using advanced technology and skilled resources in fabrication, industrial maintenance and Fibre Reinforced Plastic. We strive for excellence in delivering our products and solutions at a competitive price and service.",
    phones: ["+91 99624 11978", "+91 99625 11978"],
    emails: ["customercare@leeenterprises.co.in", "naganathanbalu@gmail.com"],
    address: "No 24 Rajagopal Street, Kadaperi, West Tambaram, Chennai, Tamil Nadu, India",
    hours: "Mon - Fri: 7:00 - 17:00",
    socials: [
      { platform: "linkedin", href: "#" },
      { platform: "youtube", href: "#" },
      { platform: "facebook", href: "#" },
    ],
  },
  nav: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Projects", href: "/#projects" },
    { label: "Gallery", href: "/gallery" },
    { label: "Contact", href: "/contact" },
  ],
  quoteCta: { label: "Get a Quote", href: "/contact" },
};

export const homeContent: HomeContent = {
  hero: {
    eyebrow: "FRP Solutions for a Stronger Tomorrow",
    title: "Built to Last. Engineered to",
    highlight: "Perform.",
    description:
      "Advanced FRP solutions for industrial construction, protection and maintenance across Chennai and Tamil Nadu.",
    image: "/images/hero-plant.jpg",
    primaryCta: { label: "Explore Our Services", href: "#services" },
    secondaryCta: { label: "See Our Work", href: "#projects" },
    highlights: [
      { icon: "shield-check", title: "30+ Years", subtitle: "of Industry Experience" },
      { icon: "settings", title: "12,500+ Projects", subtitle: "Delivered" },
      { icon: "handshake", title: "Trusted by", subtitle: "Leading Industries" },
    ],
  },
  services: {
    eyebrow: "Our Services",
    title: "Comprehensive FRP Solutions",
    subtitle:
      "Delivering high-quality and durable solutions across various industrial applications.",
    featuredCount: 6,
    cta: { label: "View All Services", href: "/services" },
  },
  about: {
    eyebrow: "About Lee Enterprises",
    title: "Precision in Every Layer",
    description:
      "Lee Enterprises is committed to customer delight through novel solutions, advanced technology and skilled resources in fabrication, industrial maintenance and Fibre Reinforced Plastic. From West Tambaram, Chennai, we run over a dozen site operations for clients like Apollo Tyres and JK Tyres.",
    points: ["Superior Quality", "Reliable & Durable", "Expert Technical Team"],
    images: { primary: "/images/about-plant.jpg", secondary: "/images/svc-supplies.jpg" },
    cta: { label: "Learn More", href: "/about" },
  },
  projects: {
    eyebrow: "Our Projects",
    title: "Building Excellence Across",
    highlight: "Industries",
    description:
      "From industrial plants to custom applications, our work speaks for itself.",
    image: "/images/projects-dusk.jpg",
    cta: { label: "View Our Projects", href: "#projects" },
    stats: [
      { icon: "trophy", value: 30, suffix: "+", label: "Years" },
      { icon: "handshake", value: 12500, suffix: "+", label: "Projects" },
      { icon: "users", value: 8650, suffix: "+", label: "Happy Clients" },
    ],
  },
  cta: {
    title: "Let's Build a Stronger, Longer Lasting Tomorrow",
    description: "Get in touch with us for your FRP construction and maintenance needs.",
    button: { label: "Contact Us", href: "tel:+919962411978" },
  },
};
