import type { AboutContent } from "./types";

export const aboutContent: AboutContent = {
  hero: {
    title: "About Us",
    subtitle:
      "Committed to customer delight through novel solutions, advanced technology and a skilled FRP workforce.",
    image: "/images/about-plant.jpg",
  },
  history: {
    eyebrow: "Our History & Facts",
    title: "Built on Passion, Grown on Trust",
    paragraphs: [
      "Lee Enterprises is an initiative of Mr. Naganathan, an arts graduate who faced every hardship in life before entering the field of fabrication works and industrial building maintenance, especially specialised FRP labour works and supplies in Chennai. We operate from our registered office in West Tambaram with over a dozen site operations for the likes of Apollo Tyres and JK Tyres.",
      "Since our inception in 2016, we have concentrated on delivering skilled and quality service to our patrons. Customer delight means exceeding expectations with proactive solutions that solve today's problem and anticipate tomorrow's challenges. With our experienced technical team and seasoned staff, we deliver a delightful service every time.",
    ],
    since: "2016",
    images: { primary: "/images/svc-laying.jpg", secondary: "/images/svc-manufacturing.jpg" },
  },
  stats: [
    { icon: "award", value: 13691, suffix: "", label: "Projects Completed" },
    { icon: "handshake", value: 1725, suffix: "", label: "Satisfied Clients" },
    { icon: "hard-hat", value: 984, suffix: "", label: "Workers Employed" },
    { icon: "repeat", value: 70, suffix: "%", label: "Repeat Customers" },
  ],
  director: {
    eyebrow: "Director's Message",
    title: "Follow Your Passion, Success Will Follow",
    greeting: "At the outset, I would like to extend my warm wishes to all my patrons!",
    quote:
      "Follow your passion, success will follow you. Also never forget your roots and footprints on your march to success.",
    paragraphs: [
      "Hailing from a rural background and a tough, competitive world, my passion was to create an indelible impact on society and the generations to follow, through entrepreneurship on a par excellence platform, giving my customers a delightful experience by understanding their exact needs and finding a proactive, durable and long lasting solution.",
      "I am happy that this is backed by the fact that 70% of our clients are repeat customers. Quality, Innovation, Consistency, Dedication and Customer Delight will remain our prime identity. Backed by a technically sound, certified and loyal team, we have delivered outstanding quality and service to our customers.",
      "We strive to inculcate good manufacturing practices and constant quality improvement through comprehensive documentation, audits and training. Our quest for par excellence keeps us updated on the latest trends and technologies by frequenting exhibitions and research seminars across the country and around the globe. I take this opportunity to reaffirm our commitment to offer you the highest level of quality and service standards.",
    ],
    name: "Mr. Naganathan",
    role: "Founder & CEO, Lee Enterprises",
  },
  vision: {
    eyebrow: "Our Vision & Mission",
    title: "Customer Delight, Delivered Through FRP",
    statement:
      "Lee Enterprises is committed to seeking customer delight through novel solutions to our customers' needs using advanced technology, skilled resources in fabrication, industrial maintenance and the Fibre Reinforced Plastic arena.",
    missionTitle: "Our Mission",
    mission: [
      "Strive for par excellence in product and solution delivery.",
      "Offer competitive pricing and superior service.",
      "Develop a skilled and certified workforce.",
      "Establish a state-of-the-art training facility.",
      "Promote mass employment and contribute to economic development.",
    ],
  },
  expertise: {
    eyebrow: "Custom FRP Products",
    title: "Custom FRP Products and Expert Guidance",
    paragraphs: [
      "Our technical consultants identify the right solution and deliver a durable, long lasting result, and Fibre Reinforced Plastic is the answer to that quest. We specialise in custom products and complete solutions for FRP projects, and we provide technology guidance to customers who want customised FRP deployment in their factories.",
      "We are now setting up our own state-of-the-art production unit to extend into manufacturing a customised FRP product line, and exploring every FRP application avenue.",
    ],
    processes: ["Pultrusion & Filament Winding", "SMC / BMC Moulding", "Hand Lay-up"],
    applicationsTitle: "FRP Application Avenues",
    applications: [
      "Electricity",
      "Landscaping",
      "Wastewater Treatment",
      "Cooling Towers",
      "Agriculture",
      "Aquaculture",
      "Marine",
      "Aerospace",
    ],
    image: "/images/svc-coating.jpg",
  },
  team: {
    eyebrow: "Meet Our Team",
    title: "The People Behind Every Layer",
    subtitle: "A technically sound, certified and loyal team delivering quality on every site.",
    members: [
      { name: "Rajesh", role: "General Manager" },
      { name: "Krishnan", role: "Construction Manager" },
      { name: "Praveen Kumar", role: "Senior Architect" },
      { name: "Yashvuanth", role: "Planning Engineer" },
      { name: "Abuthahir", role: "Construction Assistant" },
      { name: "Antony", role: "Construction Assistant" },
    ],
  },
};
