import type { Service, ServiceSection, ServicesPageContent, ServiceUse } from "./types";

const qualityConstruction = (body: string): ServiceSection => ({
  icon: "badge-check",
  title: "Quality Construction",
  body,
});

const doTheJobQuickly = (service: string): ServiceSection => ({
  icon: "clock",
  title: "Do the Job Quickly",
  body: `In today's fast-paced world, we understand the importance of completing projects efficiently. We have streamlined our processes so your ${service} is executed promptly without compromising on quality. Our skilled team, cutting-edge equipment and project management expertise let us meet deadlines and minimise disruption to your operations, for a swift and hassle-free experience from start to finish.`,
});

const fabricationUses: ServiceUse[] = [
  { title: "Construction", description: "Bridges, buildings and infrastructure with exceptional durability and corrosion resistance." },
  { title: "Transportation", description: "Lightweight yet strong components for automobiles, aircraft and marine vessels, improving fuel efficiency and performance." },
  { title: "Wastewater Management", description: "Corrosion-resistant pipes, tanks and structures for wastewater treatment facilities." },
  { title: "Agriculture", description: "Irrigation systems, animal enclosures and storage solutions that stay resilient in harsh environments." },
  { title: "Aquaculture", description: "Fish tanks, aquaculture systems and marine environments where resistance to water and chemicals is paramount." },
  { title: "Marine", description: "Boat and yacht construction, maintaining structural integrity in challenging conditions." },
  { title: "Electrical", description: "FRP profiles and enclosures providing safety, insulation and protection." },
  { title: "Landscaping", description: "Durable, attractive retaining walls, boardwalks and decorative elements." },
  { title: "Cooling Towers", description: "Components that provide corrosion resistance in water cooling systems." },
  { title: "Aerospace", description: "Composites that reduce weight while maintaining strength and structural integrity." },
];

const fabricationQuality = qualityConstruction(
  "FRP's true potential is realised only when it is handled with precision and excellence. Our experienced professionals follow the highest industry standards so your FRP products meet stringent quality benchmarks. We source the finest FRP materials and employ best practices, so every product we fabricate stands for strength, durability and long-lasting performance.",
);

export const services: Service[] = [
  {
    slug: "frp-maintenance",
    title: "FRP Maintenance",
    summary: "Inspection, repair and enhancement of FRP components for long service life.",
    image: "/images/svc-maintenance.jpg",
    icon: "wrench",
    overview:
      "Experience seamless operations with our top-notch FRP maintenance services. We specialise in Fibre Reinforced Polymer (FRP) maintenance, ensuring the longevity and optimal performance of your structures. Our dedicated team of experts employs advanced techniques to inspect, repair and enhance FRP components, keeping them in pristine condition. Trust us for comprehensive FRP maintenance that prioritises safety, durability and efficiency, and elevate the reliability of your FRP assets.",
    sections: [doTheJobQuickly("FRP maintenance")],
    gallery: ["/images/svc-maintenance.jpg", "/images/svc-coating.jpg", "/images/gallery-cooling-tower.jpg", "/images/svc-manufacturing.jpg"],
  },
  {
    slug: "frp-laying",
    title: "FRP Laying",
    summary: "High-quality FRP lining and laying for floors, tanks and structures.",
    image: "/images/svc-laying.jpg",
    icon: "layers",
    overview:
      "We take pride in providing high-quality solutions for your Fibre Reinforced Polymer needs. FRP Laying is a specialised service that combines expertise, innovation and efficiency to create durable solutions for a wide range of applications. Whether in the industrial, commercial or residential sector, our FRP laying services are tailored to your specific requirements.",
    sections: [
      qualityConstruction(
        "The strength and durability of FRP materials are fully realised only when they are installed with precision and excellence. With experienced professionals and a focus on the latest industry standards, we make sure your FRP laying project meets or exceeds expectations. We source top-quality FRP materials and follow best practices for long-lasting, reliable construction that stands the test of time.",
      ),
      doTheJobQuickly("FRP laying project"),
    ],
    gallery: ["/images/svc-laying.jpg", "/images/svc-coating.jpg", "/images/svc-jobworks.jpg", "/images/svc-maintenance.jpg"],
  },
  {
    slug: "frp-coating",
    title: "FRP Coating",
    summary: "Chemical and corrosion resistant coatings for harsh environments.",
    image: "/images/svc-coating.jpg",
    icon: "paint-roller",
    overview:
      "Welcome to our world of FRP coating, where innovation meets quality. We deliver top-notch Fibre Reinforced Polymer coating services for diverse industries. Our expertise, attention to detail and commitment to customer satisfaction make us a trusted partner in protective coatings.",
    sections: [
      qualityConstruction(
        "The efficacy of FRP coatings relies on precise application and exceptional workmanship. Our experienced team follows the highest industry standards so your coating project is executed with precision and care. We source premium FRP materials and employ best practices for coatings that offer longevity, protection and durability.",
      ),
      {
        icon: "shield-check",
        title: "Life",
        body: "The life of your structures and equipment matters to us. Our FRP coatings extend the lifespan of your assets with a robust shield against corrosion, abrasion and environmental factors, protecting your investment and sustaining equipment performance.",
      },
      {
        icon: "target",
        title: "Purpose",
        body: "Our purpose is to protect and enhance. FRP coatings safeguard surfaces and structures while improving their resistance and performance, whether against chemical exposure, water damage or harsh weather.",
      },
    ],
    uses: {
      intro: "FRP coatings find applications in many industries, including but not limited to:",
      items: [
        { title: "Industrial", description: "Protecting equipment, tanks and pipelines from corrosive substances and extreme conditions." },
        { title: "Marine", description: "Guarding vessels and marine structures against the corrosive effects of saltwater." },
        { title: "Pipelines", description: "Corrosion resistance and durability for underground pipelines." },
        { title: "Chemical Processing", description: "Protection against harsh chemicals, acids and bases in processing plants." },
        { title: "Infrastructure", description: "Longer life for bridges, water treatment plants and wastewater facilities." },
        { title: "Oil and Gas", description: "Protecting equipment and structures from corrosion and environmental wear." },
        { title: "Agriculture", description: "Safeguarding agricultural equipment, storage tanks and infrastructure." },
        { title: "Commercial and Residential", description: "Protecting structural elements and maintaining aesthetics in buildings." },
      ],
      outro:
        "Choosing our FRP coating services keeps your assets safe and long-lasting, reduces maintenance costs and improves overall performance and appearance.",
    },
    gallery: ["/images/svc-coating.jpg", "/images/svc-manufacturing.jpg", "/images/gallery-cooling-tower.jpg", "/images/svc-maintenance.jpg"],
  },
  {
    slug: "frp-job-works",
    title: "FRP Job Works",
    summary: "Skilled FRP labour and fabrication tailored to your project needs.",
    image: "/images/svc-jobworks.jpg",
    icon: "hard-hat",
    overview:
      "Your trusted partner in Fibre Reinforced Polymer solutions. We specialise in exceptional FRP construction and services tailored to your unique needs, and our commitment to innovation, quality and customer satisfaction sets us apart in the industry.",
    sections: [
      qualityConstruction(
        "The true value of FRP solutions is realised when they are built with precision and excellence. Our experienced team follows the highest industry standards so every FRP project is executed with meticulous care. We source top-quality materials and employ best practices for construction that embodies strength, durability and long-lasting performance.",
      ),
    ],
    uses: {
      intro: "FRP solutions have a wide range of applications across industries, including:",
      items: [
        { title: "Construction", description: "Architectural elements, structural reinforcements and building components with durability and corrosion resistance." },
        { title: "Transportation", description: "Lightweight, strong components for automobiles, aircraft, trains and marine vessels." },
        { title: "Infrastructure", description: "Bridges with longevity and resilience in challenging environments." },
        { title: "Wastewater Management", description: "Corrosion-resistant pipes, tanks and structures for efficient treatment." },
        { title: "Agriculture", description: "Irrigation systems, animal enclosures and storage that withstand farming conditions." },
        { title: "Aquaculture", description: "Fish tanks and aquaculture systems resistant to water and chemicals." },
        { title: "Marine", description: "Long-lasting, water-resistant boat and yacht construction." },
        { title: "Electrical", description: "Profiles and enclosures for safety, insulation and protection." },
        { title: "Landscaping", description: "Retaining walls, boardwalks and decorative elements." },
        { title: "Cooling Towers", description: "Corrosion resistance and structural integrity in cooling tower construction." },
        { title: "Aerospace", description: "Composites that cut weight while keeping structural integrity." },
      ],
      outro:
        "Choose a partner committed to quality, innovation and a diverse range of applications that can transform your projects.",
    },
    gallery: ["/images/svc-jobworks.jpg", "/images/svc-fabrication.jpg", "/images/svc-laying.jpg", "/images/gallery-cooling-tower.jpg"],
  },
  {
    slug: "custom-manufacturing",
    title: "Custom Manufacturing",
    summary: "FRP products engineered and built to your specification.",
    image: "/images/svc-manufacturing.jpg",
    icon: "factory",
    overview:
      "Your gateway to bespoke Fibre Reinforced Polymer solutions. We take pride in creating tailor-made FRP products that align perfectly with your specific needs. With a deep commitment to excellence, customisation and advanced manufacturing processes, we stand as a leader in FRP manufacturing.",
    sections: [
      {
        icon: "hammer",
        title: "Built to Your Specification",
        body: "Custom-made FRP manufacturing ensures the solutions you receive are perfectly suited to your project requirements, giving enhanced performance, longevity and a seamless fit for your specific application.",
      },
    ],
    uses: {
      intro: "FRP custom manufacturing opens up applications across many industries, including but not limited to:",
      items: [
        { title: "Construction", description: "Custom components for architectural elements, structural reinforcements and facades." },
        { title: "Transportation", description: "Tailored parts that improve performance and fuel efficiency of vehicles, aircraft and boats." },
        { title: "Infrastructure", description: "Custom solutions for bridges, walkways and building components." },
        { title: "Wastewater Management", description: "Custom structures, tanks and pipes with corrosion resistance." },
        { title: "Agriculture", description: "Bespoke irrigation systems, animal enclosures and storage." },
        { title: "Aquaculture", description: "Custom-made tanks and aquaculture systems for aquatic environments." },
        { title: "Marine", description: "Tailor-made components for boat and yacht construction." },
        { title: "Electrical", description: "Custom profiles and enclosures for a perfect, safe fit." },
        { title: "Landscaping", description: "Durable, attractive landscape features and decorative elements." },
        { title: "Cooling Towers", description: "Custom components for corrosion resistance and structural integrity." },
        { title: "Aerospace", description: "Tailored composites offering strength while reducing weight." },
      ],
      outro: "Experience the freedom and flexibility of customised FRP solutions with us.",
    },
    gallery: ["/images/svc-manufacturing.jpg", "/images/svc-supplies.jpg", "/images/svc-fabrication.jpg", "/images/gallery-cooling-tower.jpg"],
  },
  {
    slug: "products-supplies",
    title: "Products & Supplies",
    summary: "FRP materials, resins, accessories and related services.",
    image: "/images/svc-supplies.jpg",
    icon: "package",
    overview:
      "Your trusted partner for FRP products, supplies and services. We provide top-notch solutions in composite materials, and our FRP expertise combined with a commitment to innovation lets us supply products that serve a diverse range of industries.",
    sections: [fabricationQuality],
    uses: {
      intro: "Our FRP products and supplies serve a wide spectrum of needs, including but not limited to:",
      items: fabricationUses,
      outro:
        "Our commitment to quality and innovation keeps our FRP products diverse and optimised for their specific applications.",
    },
    gallery: ["/images/svc-supplies.jpg", "/images/svc-manufacturing.jpg", "/images/svc-fabrication.jpg", "/images/svc-maintenance.jpg"],
  },
  {
    slug: "fabrication-services-supplies",
    title: "Fabrication Services & Supplies",
    summary: "End-to-end FRP fabrication with quality materials and supplies.",
    image: "/images/svc-fabrication.jpg",
    icon: "hammer",
    overview:
      "Your trusted partner for all your FRP fabrication needs. We are dedicated to top-notch solutions in composite materials, and our FRP fabrication expertise combined with a commitment to innovation lets us deliver products and services for a diverse range of industries.",
    sections: [fabricationQuality],
    uses: {
      intro: "FRP's strength and versatility make it useful across diverse industries, including but not limited to:",
      items: fabricationUses,
      outro:
        "Let us be your partner in harnessing the potential of FRP across these industries and beyond.",
    },
    gallery: ["/images/svc-fabrication.jpg", "/images/svc-jobworks.jpg", "/images/svc-supplies.jpg", "/images/svc-laying.jpg"],
  },
];

export const servicesPage: ServicesPageContent = {
  hero: {
    title: "Our Services",
    subtitle:
      "FRP maintenance, laying, coating, job works, custom manufacturing, fabrication and supplies, delivered by a skilled and certified team.",
    image: "/images/gallery-cooling-tower.jpg",
  },
  intro: {
    eyebrow: "What We Offer",
    title: "Complete FRP Solutions Under One Roof",
    subtitle:
      "From assessment and fabrication to installation and long-term maintenance, we handle every stage of your FRP project.",
  },
  process: {
    eyebrow: "Our Process",
    title: "How We Deliver Every FRP Project",
    description:
      "A systematic workflow for FRP labour works and supplies keeps every task efficient and every result high quality.",
    steps: [
      { icon: "clipboard", title: "Project Assessment", description: "Define the project's size and scope, identify the FRP materials needed, and assess timelines, budget and labour requirements." },
      { icon: "users", title: "Crew Selection", description: "Recruit and select skilled labourers and technicians experienced in FRP installation and fabrication." },
      { icon: "shield-check", title: "Site Preparation", description: "Implement safety protocols, PPE and hazard identification, and provide the tools and equipment for FRP work." },
      { icon: "hammer", title: "Installation & Fabrication", description: "Prepare clean surfaces, transport and store FRP materials safely on-site, and customise components as needed." },
      { icon: "badge-check", title: "Quality Control", description: "Inspect the installation against specifications and test the strength and integrity of FRP components." },
      { icon: "wrench", title: "Maintenance", description: "Develop a maintenance plan that ensures the longevity of your FRP components." },
    ],
  },
  customCta: {
    title: "Need Something Custom?",
    description: "Tell us about your FRP requirement and our consultants will design a durable, long lasting solution.",
    button: { label: "Talk to an Expert", href: "/contact" },
  },
};
