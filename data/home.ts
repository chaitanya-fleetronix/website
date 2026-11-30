import type { Challenge, ClientLogo, Industry, Pillar, ProductPreview, WorkflowStep } from "@/types";

/**
 * Home page copy. Company messaging, client logos, industries and the
 * "what / who / why" pillars are adapted from the live website (fleetronix.io).
 */

export const hero = {
  kicker: "Empowering the next generation of logistics",
  headline: "Protect Your Cargo. Stay in Control of Every Trip.",
  supporting:
    "Fleetronix combats in-transit theft and keeps material movement visible with cargo sealing, real-time tracking, a 24/7 control tower and data-driven insights, trusted by clients from TMT manufacturers to Fortune 500 companies.",
  highlights: [
    { icon: "shield", label: "Safer cargo" },
    { icon: "chart", label: "Greater visibility" },
    { icon: "check", label: "Smarter operations" },
  ],
} as const;

/** Client logos as published on the live website. Files live in /public/logos. */
export const clientLogos: ClientLogo[] = [
  { id: "jk-cement", name: "JK Cement", src: "/logos/jkc.jpg" },
  { id: "sagar-cement", name: "Sagar Cement", src: "/logos/sagar-cement.jpg" },
  { id: "shivam-iron-steel", name: "Shivam Iron & Steel", src: "/logos/shivam-iron-steel.jpg" },
  { id: "shah-sponge-power", name: "Shah Sponge & Power", src: "/logos/shah-sponge-power.jpg" },
  { id: "jai-balaji", name: "Jai Balaji", src: "/logos/jai-balaji.jpg" },
  { id: "raic-integrated", name: "Raic Integrated", src: "/logos/raic-integrated.jpg" },
  { id: "shree-nakoda", name: "Shree Nakoda", src: "/logos/shree-nakoda.jpg" },
  { id: "eloquent-steel", name: "Eloquent Steel", src: "/logos/eloquent-steel.jpg" },
  { id: "carbon-resources", name: "Carbon Resources", src: "/logos/carbon-resources.jpg" },
  { id: "maan-shakti", name: "Maan Shakti", src: "/logos/maan-shakti.jpg" },
  { id: "nilkanth", name: "Nilkanth", src: "/logos/nilkanth.jpg" },
  { id: "mittal", name: "Mittal", src: "/logos/mittal.jpg" },
  { id: "alaknanda", name: "Alaknanda", src: "/logos/alaknanda.jpg" },
  { id: "atibir", name: "Atibir", src: "/logos/atibir.jpg" },
  { id: "balmukund", name: "Balmukund", src: "/logos/balmukund.jpg" },
  { id: "hira", name: "Hira", src: "/logos/hira.jpg" },
  { id: "narsingh", name: "Narsingh", src: "/logos/narsingh.jpg" },
  { id: "sanvijay", name: "Sanvijay", src: "/logos/sanvijay.jpg" },
  { id: "shyam", name: "Shyam", src: "/logos/shyam.jpg" },
  { id: "amiya", name: "Amiya", src: "/logos/amiya.jpg" },
  { id: "alok", name: "Alok", src: "/logos/alok.jpg" },
];

export const challenges: Challenge[] = [
  {
    id: "theft",
    title: "In-transit theft risk",
    description:
      "Material can be diverted or pilfered between loading and delivery, and the loss is often discovered too late.",
    icon: "shield",
  },
  {
    id: "visibility",
    title: "Limited movement visibility",
    description:
      "Once a vehicle leaves the gate, teams rely on phone calls and driver updates to know where cargo actually is.",
    icon: "eye",
  },
  {
    id: "delay",
    title: "Delayed issue identification",
    description:
      "Unplanned halts, route deviations and tracker disconnections go unnoticed until they affect delivery.",
    icon: "clock",
  },
  {
    id: "coordination",
    title: "Manual operational coordination",
    description:
      "Plants, transporters and security teams work from separate records, making exceptions slow to resolve.",
    icon: "users",
  },
];

/** "Reasons to partner with Fleetronix" panels, adapted from the live site. */
export const pillars: Pillar[] = [
  {
    id: "what",
    title: "What we do",
    paragraphs: [
      "Fleetronix builds logistics solutions with one purpose: stop theft and keep valuable materials monitored from origin to destination. Data is the force we use to reshape how cargo moves.",
      "Real-time tracking, disciplined inventory control and seamless connections between plants, transporters and the control tower give your team the precision to act early and deliver every time.",
    ],
    image: "/images/pillars/what.jpg",
  },
  {
    id: "who",
    title: "Who we do it for",
    paragraphs: [
      "Our clients range from regional TMT manufacturers to Fortune 500 companies. Each gets the same customer-centred approach: secure raw-material transport, optimised supply chains and operations that simply run smoother.",
      "We take pride in being a trusted partner, delivering seamless movement and a superior experience for the teams that depend on it.",
    ],
    image: "/images/pillars/who.jpg",
  },
  {
    id: "why",
    title: "Why Fleetronix",
    paragraphs: [
      "Everything we do revolves around safety. Led by an exceptional team of women entrepreneurs and backed by cutting-edge technology, we take the lead in advancing how logistics operate.",
      "Smart connections and foresight deter theft, prioritise safety and simplify complexity. Partner with us for a data-driven future where safety and value come first.",
    ],
    image: "/images/pillars/why.jpg",
  },
];

export const homeWorkflow: WorkflowStep[] = [
  {
    step: 1,
    title: "Seal and record",
    description: "Apply tamper-evident seals and record the details in the system.",
    icon: "box",
  },
  {
    step: 2,
    title: "Track movement",
    description: "Follow vehicle location and progress against the planned route.",
    icon: "truck",
  },
  {
    step: 3,
    title: "Monitor exceptions",
    description: "The control tower identifies unusual activity and communicates it.",
    icon: "alert",
  },
  {
    step: 4,
    title: "Inspect at destination",
    description: "Verify seals and cargo on arrival against the recorded details.",
    icon: "inspect",
  },
  {
    step: 5,
    title: "Review reports",
    description: "Access trip reports and performance insights for every movement.",
    icon: "report",
  },
];

/** Industries served, as listed on the live website. */
export const industries: Industry[] = [
  {
    id: "construction-cement",
    name: "Construction & cement",
    description: "Clinker, fuel, additives and finished cement moving between plants and sites.",
    image: "/images/industries/construction-cement.jpg",
  },
  {
    id: "steel",
    name: "Steel & TMT manufacturing",
    description: "Sponge iron, ore and coal inbound; billets and TMT bars outbound.",
    image: "/images/industries/steel-tmt.jpg",
  },
  {
    id: "oil-gas-mining",
    name: "Oil, gas & mining",
    description: "Mine-to-plant movement of ore, coal and minerals across long, remote routes.",
    image: "/images/industries/oil-gas-mining.jpg",
  },
  {
    id: "cargo-logistics",
    name: "Cargo & logistics",
    description: "Port-to-plant and third-party movement of bulk and high-value cargo.",
    image: "/images/industries/cargo-logistics.jpg",
  },
  {
    id: "agriculture",
    name: "Agriculture",
    description: "Seasonal, high-volume movement of produce and inputs between farms, mandis and mills.",
    image: "/images/industries/agriculture.jpg",
  },
];

/**
 * Product screenshots. The current images are mock-ups of the control tower
 * and analytics screens rendered in the Fleetronix palette with illustrative
 * data (3200×2000). Swap `src` for approved screenshots of the live product
 * when available; remove sensitive information before adding.
 */
export const productPreviews: ProductPreview[] = [
  {
    id: "control-tower",
    title: "Control tower",
    caption: "A unified view of trips in progress, current status and open exceptions.",
    icon: "monitor",
    src: "/images/screenshots/control-tower.png",
  },
  {
    id: "analytics",
    title: "Performance analytics",
    caption: "Trip, halt, transporter, material and seal reporting in one place.",
    icon: "chart",
    src: "/images/screenshots/performance-analytics.png",
  },
];

export const companyIntro = {
  headline: "Founded to combat supply-chain theft. Built to keep every delivery moving.",
  body:
    "Fleetronix was founded by visionary women entrepreneurs with a single mission: end the supply-chain theft that plagues manufacturers, including Fortune 500 clients. From a team of four to 180, we have grown by combining technology, field execution and a dedicated control tower into solutions that keep cargo safe and operations streamlined.",
};
