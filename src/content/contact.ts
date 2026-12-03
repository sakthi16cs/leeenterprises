import type { ContactContent } from "./types";

const mapQuery = encodeURIComponent("24 Rajagopal Street, Kadaperi, West Tambaram, Chennai, Tamil Nadu");

export const contactContent: ContactContent = {
  hero: {
    title: "Contact Us",
    subtitle: "Talk to our FRP experts about your construction, coating, fabrication or maintenance requirement.",
    image: "/images/projects-dusk.jpg",
  },
  help: {
    eyebrow: "Need Help?",
    title: "We're Here to Help You",
    intro:
      "Lee Enterprises is committed to seeking customer delight through our novel solutions to our customer needs using advanced technology.",
  },
  form: {
    eyebrow: "Get In Touch",
    title: "Get In Touch With Us",
    subtitle: "Share a few details about your project and our team will get back to you shortly.",
    submitLabel: "Send Message",
    successMessage: "Thank you! Your message has been received. Our team will contact you shortly.",
  },
  map: {
    title: "Visit Our Office",
    embedUrl: `https://www.google.com/maps?q=${mapQuery}&output=embed`,
    directionsUrl: `https://www.google.com/maps/dir/?api=1&destination=${mapQuery}`,
  },
};
