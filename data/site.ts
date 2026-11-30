import type { NavItem, Stat } from "@/types";

/**
 * Company facts are taken from the live website (fleetronix.io) as published
 * on 2026-09-24. Update here when the company confirms changes.
 */
export const company = {
  name: "Fleetronix",
  legalName: "Fleetronix Systems Private Limited",
  email: "info@fleetronix.io",
  phone: "+91 91543 01401" as string | null,
  phoneHref: "tel:+919154301401",
  address: "Plot No 70/P, 1st Floor, Road No 05, Janardhan Hills, Gachibowli, Hyderabad 500032" as string | null,
  addressLines: ["Plot No 70/P, 1st Floor, Road No 05", "Janardhan Hills, Gachibowli", "Hyderabad, Telangana 500032"],
  tagline: "Empowering the next generation of logistics.",
  /** Google Maps embed for the Gachibowli office, as supplied by Fleetronix. */
  mapEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.46826730792!2d78.36633577522183!3d17.437287601365703!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb93ba9f335a2f%3A0x1179f46807067ada!2sFleetronix%20Systems%20Private%20Limited!5e0!3m2!1sen!2sin!4v1790403501273!5m2!1sen!2sin",
  mapLink: "https://www.google.com/maps/search/?api=1&query=Fleetronix%20Systems%20Private%20Limited%20Gachibowli%20Hyderabad",
  intro:
    "Fleetronix Systems Private Limited combines technology, field execution and a dedicated control tower to combat cargo theft and keep material movement visible from origin to destination.",
} as const;

export const navItems: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Our Solution", href: "/solutions" },
  { label: "About Us", href: "/about" },
  { label: "Contact Us", href: "/contact" },
];

export const demoCta: NavItem = { label: "Book a Demo", href: "/book-demo" };

export const footerLinks: NavItem[] = [...navItems, demoCta];

export const legalLinks: NavItem[] = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms-conditions" },
];

export const aboutSectionLinks: NavItem[] = [
  { label: "Company", href: "#company" },
  { label: "Journey", href: "#journey" },
  { label: "Leadership", href: "#founders" },
  { label: "Values", href: "#values" },
  { label: "Team", href: "#team" },
  { label: "Testimonials", href: "#testimonials" },
];

/** Headline figures published on the live site's "Fleetronix is" strip. */
export const stats: Stat[] = [
  { id: "trips", label: "Trips completed", value: 100, suffix: "K" },
  { id: "routes", label: "Routes covered", value: 100, suffix: "+" },
  { id: "clients", label: "Clients served", value: 45, suffix: "+" },
  { id: "drivers", label: "Drivers on the platform", value: 80, suffix: "K" },
  { id: "kms", label: "Kilometres travelled", value: 27, suffix: "M" },
];

/** Shown wherever the mock submission service is active. */
export const previewNotice =
  "Preview form — submissions are validated but not sent. Connect a submission service to go live.";

export const privacyNotice = {
  title: "How we use your information",
  paragraphs: [
    "The details you share in this form are used only to respond to your enquiry or demo request and to understand your logistics requirements.",
    "Your information is not sold or shared with third parties for marketing. You can ask us to update or remove it at any time by writing to info@fleetronix.io.",
    "Preferred demo dates and times are treated as preferences. A meeting is only confirmed once our team has contacted you.",
  ],
};
