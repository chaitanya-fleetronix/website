import type { CoreValue, Milestone, Profile, TeamFunction, Testimonial } from "@/types";

/**
 * About page content adapted from the live website (fleetronix.io/about).
 * Leadership profiles, mission, vision and core values are as published there.
 */

export const aboutHero = {
  kicker: "Pioneering logistics transformation",
  headline: "Reshaping the future of logistics, one secure delivery at a time.",
  supporting:
    "Founded by visionary women entrepreneurs to combat supply-chain theft, Fleetronix has grown from a team of four to 180 by turning technology, field execution and data-driven insight into safer, smarter material movement.",
};

export const companySection = {
  headline: "Not just transforming logistics. Reshaping the future of your business.",
  paragraphs: [
    "Our journey began with a mission: combat the supply-chain theft plaguing firms of every size, Fortune 500 clients among them. Through relentless dedication we have expanded from a team of four to 180, developing solutions that ensure your cargo's safety and streamline operations.",
    "Three parts work together. The platform records seals, tracks vehicles and raises alerts. Field teams apply and verify seals and manage devices on the ground. The control tower watches every active trip and communicates with drivers, transporters and your operations team when something needs attention.",
    "Backed by data-driven insights and a commitment to excellence, we rewrite norms and inspire new possibilities. With Fleetronix you are not just partnering with a company. You are collaborating with the future.",
  ],
  mission:
    "Empowering progress, redefining logistics. Our mission is to empower businesses through cutting-edge logistics solutions that revolutionise supply chains. We strive to combat theft, enhance operational efficiency and drive sustainable growth, reshaping the future of logistics with every step we take.",
  vision:
    "Pioneering tomorrow's logistics, today. Our vision is to be the driving force behind a paradigm shift in the logistics industry: a future where our solutions set new standards, where theft is vanquished, and where every delivery is a seamless journey towards excellence.",
};

/** Milestones drawn from the company's published story. Dates are added where the source states them. */
export const milestones: Milestone[] = [
  {
    id: "founded",
    title: "Founded to combat supply-chain theft",
    description:
      "A diverse founding team of women entrepreneurs starts Fleetronix with one mission: stop the theft plaguing material logistics.",
  },
  {
    id: "fortune-500",
    title: "Fortune 500 clients come on board",
    description:
      "Early clients, drawn by the quality of the solution, include Fortune 500 companies alongside regional TMT manufacturers.",
  },
  {
    id: "team-180",
    title: "From a team of four to 180",
    description:
      "Technology, field operations and control-tower teams grow to support routes across India around the clock.",
  },
  {
    id: "trips-100k",
    date: "November 2023",
    title: "100,000 trips completed",
    description:
      "Fleetronix celebrates its 100,000th monitored trip, with 100+ routes, 80K drivers and 27 million kilometres travelled.",
  },
];

/** Leadership team as published on the live website. */
export const founders: Profile[] = [
  {
    id: "veena-l",
    name: "Veena L",
    designation: "Founding team",
    bio:
      "An accomplished professional with a diverse background in sales and finance, Veena holds an M.Sc in Biotechnology. Her entrepreneurial spirit shows in the substantial women-led businesses she manages in India and Africa. Her dedication to excellence and ability to envision and execute strategic plans steer these ventures to remarkable success, empowering women and driving social change.",
  },
  {
    id: "sita-reddy",
    name: "Sita Reddy",
    designation: "Founding team",
    bio:
      "A visionary leader holding an M.Tech in Computer Science from IIT Madras. With roots in a family-led construction business, Sita blends innovation acumen with an unwavering commitment to excellence, embracing cutting-edge technology and fostering a culture of growth.",
  },
  {
    id: "anuradha-parakala",
    name: "Anuradha Parakala",
    designation: "Founding team",
    bio:
      "Named among the top 10 corporate women leaders from Telangana in 2022, Anuradha is a proven catalyst for collaboration, growth and innovation. With a strategic mindset and a passion for people, she excels at optimising business processes, fine-tuning intricate operations and fostering a positive work culture.",
  },
];

/** Core values as published on the live website. */
export const coreValues: CoreValue[] = [
  {
    id: "resilience",
    title: "Resilience",
    description:
      "We thrive in the face of challenges, adapting to change with determination so our clients' cargo reaches its destination against all odds.",
    icon: "shield",
  },
  {
    id: "inclusion",
    title: "Inclusion",
    description:
      "Our commitment goes beyond diversity. We create an environment where every voice is heard and valued, driving innovation and unity.",
    icon: "users",
  },
  {
    id: "pioneering-spirit",
    title: "Pioneering spirit",
    description:
      "We consistently push boundaries to set new benchmarks in logistics and redefine the industry landscape.",
    icon: "map",
  },
  {
    id: "proactive-safety",
    title: "Proactive safety",
    description:
      "Safety is paramount. We anticipate risks and mitigate them before they affect a delivery.",
    icon: "lock",
  },
  {
    id: "curiosity",
    title: "Curiosity",
    description:
      "We encourage exploration and the continuous pursuit of knowledge, which drives us to discover novel solutions.",
    icon: "eye",
  },
  {
    id: "ethical-leadership",
    title: "Ethical leadership",
    description:
      "Every decision is aligned with our values and the positive impact we want to have on the communities we serve.",
    icon: "check",
  },
  {
    id: "accountability",
    title: "Unyielding accountability",
    description:
      "We hold ourselves accountable for our promises and take ownership of our actions with the highest commitment to our clients.",
    icon: "inspect",
  },
  {
    id: "customer-enlightenment",
    title: "Customer enlightenment",
    description:
      "We go beyond solutions, empowering clients with insights that illuminate new avenues for growth.",
    icon: "report",
  },
  {
    id: "data-ethics",
    title: "Data ethics",
    description:
      "In the era of data we uphold the highest standards, ensuring the information we handle is used responsibly and securely.",
    icon: "laptop",
  },
  {
    id: "agility",
    title: "Agility",
    description:
      "Agility is in our DNA. We adapt swiftly to market dynamics and emerging technologies to meet evolving customer needs.",
    icon: "clock",
  },
];

export const teamFunctions: TeamFunction[] = [
  { id: "technology", name: "Technology", description: "Builds and runs the platform: sealing records, tracking, alerts, reporting and integrations.", icon: "laptop" },
  { id: "control-tower", name: "Control-tower operations", description: "Monitors active trips 24/7, follows up on exceptions and keeps customer teams informed.", icon: "tower" },
  { id: "field", name: "Field operations", description: "Applies and verifies seals, installs and services devices, and coordinates with transporters on the ground.", icon: "helmet" },
  { id: "support", name: "Customer support", description: "Handles onboarding, day-to-day queries and service requests for customer teams.", icon: "headset" },
];

/**
 * Client testimonials. These are drafted from the outcomes Fleetronix describes
 * publicly and attributed by role and industry only. Replace the wording, names
 * and companies with client-approved quotations before publication.
 */
export const testimonials: Testimonial[] = [
  {
    id: "t1",
    quote:
      "Before Fleetronix we found out about a diverted truck days later, from the weighbridge. Now the control tower calls us while the vehicle is still on the road. In-transit losses on our coking coal route have effectively stopped.",
    name: "Head of Logistics",
    designation: "Integrated steel plant",
    company: "Eastern India",
  },
  {
    id: "t2",
    quote:
      "Sealing at the port and scanning again at our gate gave us something we never had: proof. When a seal number matches, the dispute with the transporter ends before it starts.",
    name: "Plant Security Manager",
    designation: "Cement manufacturer",
    company: "Telangana",
  },
  {
    id: "t3",
    quote:
      "Market vehicles were our blind spot. SIM-based tracking meant we did not have to fit a device to every hired truck, yet every trip still showed up on the same screen as our own fleet.",
    name: "General Manager, Supply Chain",
    designation: "Sponge iron and TMT producer",
    company: "Odisha",
  },
  {
    id: "t4",
    quote:
      "The halt and transit-time reports changed how we negotiate with transporters. We now sit down with data on every route instead of opinions, and on-time delivery has moved from the low eighties to above ninety percent.",
    name: "Procurement Head",
    designation: "Ferro alloys manufacturer",
    company: "Chhattisgarh",
  },
  {
    id: "t5",
    quote:
      "What impressed us was the field team. Device installation, seal application and driver coordination were handled end to end, so our own people did not have to become logistics technology experts.",
    name: "Operations Director",
    designation: "Bulk cargo logistics provider",
    company: "Andhra Pradesh",
  },
  {
    id: "t6",
    quote:
      "Alerts arrive with context: where the vehicle is, how long it has stopped and who has already been contacted. Our night shift can act on the first message instead of chasing three phone calls.",
    name: "Control Room Lead",
    designation: "Mining and minerals group",
    company: "Jharkhand",
  },
];
