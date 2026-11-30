import type { Capability, Product, UseCase, WorkflowStep } from "@/types";

export const solutionsHero = {
  kicker: "Integrated cargo protection",
  headline: "Cargo protection. Connected visibility.",
  supporting:
    "From sealing at origin to inspection at destination, bring every stage of material movement together in one operating picture.",
};

export const capabilities: Capability[] = [
  {
    id: "sealing",
    title: "Cargo sealing and seal scanning",
    summary: "Secure cargo with tamper-evident seals and record every seal in the system.",
    description:
      "Field teams apply physical, tamper-evident seals to the vehicle or container at origin. Each seal number is scanned and recorded against the trip, with photographs where required, so the state of the cargo at departure is documented. Seals are scanned again at checkpoints and at the destination to confirm they match the record and show no signs of interference.",
    points: [
      "Tamper-evident seals applied at loading",
      "Seal numbers scanned and linked to the trip record",
      "Re-verification at checkpoints and destination",
      "Photographic evidence stored with the trip",
    ],
    icon: "lock",
  },
  {
    id: "tracking",
    title: "Real-time tracking",
    summary: "Follow vehicle movement through GPS devices and SIM-based tracking.",
    description:
      "Vehicle location is captured through GPS devices installed on owned fleets, and through SIM-based consent tracking for market vehicles that cannot be fitted with hardware. Location, halts and progress against the planned route are visible to the control tower and to your operations team throughout the trip.",
    points: [
      "GPS device tracking for owned and contracted fleets",
      "SIM-based tracking for market vehicles",
      "Route progress, halts and ETA visibility",
      "Supported integrations with existing tracking providers",
    ],
    icon: "pin",
  },
  {
    id: "control-tower",
    title: "Control-tower monitoring",
    summary: "A dedicated team watches every trip and steps in when something changes.",
    description:
      "Our control tower monitors active trips around the clock. Operators review route deviations, extended halts, tracker disconnections and other exceptions as they arise, contact drivers and transporters, and keep your team informed so that decisions are made on current information rather than after the fact.",
    points: [
      "Continuous monitoring of active trips",
      "Operator follow-up with drivers and transporters",
      "Escalation to your operations and security teams",
      "Trip closure once cargo is inspected at destination",
    ],
    icon: "monitor",
  },
  {
    id: "alerts",
    title: "Alerts and escalation",
    summary: "Identify exceptions early and communicate them to the right people.",
    description:
      "The platform raises alerts for events that need attention, including route deviation, unplanned or extended halts, movement outside operating windows, and power disconnection of the tracking device. Each alert follows an escalation path so the relevant operational team is notified and the response is recorded.",
    points: [
      "Route deviation and geofence exit",
      "Unplanned and extended halts",
      "Device power disconnection and signal loss",
      "Defined escalation paths with response records",
    ],
    icon: "bell",
  },
  {
    id: "scheduled-trips",
    title: "Scheduled trips",
    summary: "Plan movements in advance and see them progress against the plan.",
    description:
      "Trips can be scheduled with origin, destination, transporter, vehicle, material and expected timings. Scheduled trips give the control tower a baseline to monitor against, and give your team a forward view of expected inbound and outbound movement.",
    points: [
      "Planned origin, destination and timings",
      "Transporter, vehicle and material assignment",
      "Progress against plan for every trip",
      "Forward view of expected movement",
    ],
    icon: "calendar",
  },
  {
    id: "analytics",
    title: "Performance analytics",
    summary: "Turn trip data into reporting on halts, transporters, materials and seals.",
    description:
      "Every trip contributes to a reporting layer that covers trip duration and completion, halt patterns, transporter performance, material movement by route, and seal integrity outcomes. Reports support operational reviews and give procurement and plant teams evidence when working with transporters.",
    points: [
      "Trip and transit-time reporting",
      "Halt analysis by location and duration",
      "Transporter and material-wise performance",
      "Seal verification and exception summaries",
    ],
    icon: "chart",
  },
];

export const integration = {
  title: "Easy integration. End-to-end support.",
  description:
    "Fleetronix supports standard APIs for exchanging trip, vehicle and event data with your existing systems, and provides device installation, uninstallation and service assistance so your team is not left managing hardware.",
  points: [
    { title: "APIs", description: "Trip, vehicle, location and event data available for your ERP, WMS or dashboards." },
    { title: "Installation", description: "GPS device fitting on owned and contracted vehicles, coordinated with your transporters." },
    { title: "Uninstallation", description: "Device recovery and reassignment when vehicles leave the fleet or contracts end." },
    { title: "Service assistance", description: "Device replacement, SIM management and support for field and control-tower issues." },
  ],
};

export const solutionWorkflow: WorkflowStep[] = [
  { step: 1, title: "Seal the cargo and record seal details", description: "Field teams apply seals at loading and record seal numbers and photographs against the trip.", icon: "lock" },
  { step: 2, title: "Begin the trip and enable tracking", description: "The trip is started in the system and GPS or SIM-based tracking begins for the vehicle.", icon: "truck" },
  { step: 3, title: "Monitor movement and identify exceptions", description: "The control tower follows the vehicle and raises alerts for deviations, halts and disconnections.", icon: "eye" },
  { step: 4, title: "Notify the relevant operational team", description: "Exceptions are escalated to the right people with the context needed to act.", icon: "bell" },
  { step: 5, title: "Inspect cargo and seals at the destination", description: "Seals are scanned and compared with the record before unloading.", icon: "inspect" },
  { step: 6, title: "Review trip information and performance", description: "Completed trips feed reports on transit time, halts, transporters and seal outcomes.", icon: "report" },
];

export const useCases: UseCase[] = [
  {
    id: "port-to-plant",
    title: "Port to plant",
    description:
      "Imported material moves from port stockyards to plants through a mix of owned and market vehicles. Fleetronix seals cargo at the port, tracks each vehicle and confirms arrival at the plant gate.",
    icon: "ship",
    image: "/images/routes/port-to-plant.jpg",
  },
  {
    id: "mine-to-plant",
    title: "Mine to plant",
    description:
      "Ore and coal move from mines across long, often remote routes. Sealing, tracking and control-tower monitoring give plant teams confidence that what was loaded is what arrives.",
    icon: "mine",
    image: "/images/routes/mine-to-plant.jpg",
  },
];

export const vehicleNote =
  "Both use cases are supported for owned vehicles fitted with GPS devices and for market vehicles using SIM-based tracking.";

export const materials = [
  "Coal",
  "Coking coal",
  "Petroleum coke",
  "Manganese",
  "Chromite",
  "Carbon",
  "Silicon",
  "Aluminium powder",
];

export const solutionsIndustries = [
  "Construction & cement",
  "Steel & TMT manufacturing",
  "Oil, gas & mining",
  "Cargo & logistics",
  "Agriculture",
  "Pharma & retail",
];

/**
 * Product lines as published on the live website (fleetronix.io). Benefit
 * copy is adapted from each product page.
 */
export const products: Product[] = [
  {
    id: "megatrack",
    name: "Fleetronix Megatrack",
    tagline: "Unlock the full power of your fleet.",
    description:
      "Built for fleets of 5 to 100 trucks, Megatrack combines real-time tracking, route optimisation and speed alerts to turn day-to-day fleet management into a well-oiled operation.",
    highlights: [
      "Route optimisation and real-time tracking",
      "Driver performance monitoring, geofencing and compliance",
      "Fuel savings, better delivery times and asset management",
    ],
    benefits: [
      { title: "Data-driven precision", description: "Customisable reports give insight into driver performance so you stay one step ahead." },
      { title: "Optimised load mastery", description: "Advanced routing minimises travel time, fuel consumption and overall cost, and keeps delivery schedules on track." },
      { title: "Geofencing", description: "Create virtual boundaries and receive alerts the moment a vehicle leaves them." },
      { title: "Seamless customer connections", description: "Real-time updates keep your clients in the loop at every step." },
      { title: "Maintenance made simple", description: "Stay on top of maintenance schedules effortlessly and extend vehicle life." },
      { title: "Regulation compliance", description: "Keep the fleet within legal boundaries without the paperwork." },
      { title: "Cost savings", description: "Save on fuel, improve delivery times and optimise load distribution for a healthier bottom line." },
    ],
    icon: "truck",
    image: "/images/products/megatrack.jpg",
  },
  {
    id: "enterprise-fleet-administration",
    name: "Enterprise Fleet Administration",
    tagline: "Guiding your logistics future.",
    description:
      "A comprehensive service that uses real-time monitoring, data analysis and predictive modelling to streamline complex logistics operations. Your cargo stays under a watchful eye 24/7, with alerts and reports that turn continuous monitoring into actionable decisions.",
    highlights: [
      "Data-driven decisions for risk prevention and timely delivery",
      "Real-time tracking with theft alerts for secure logistics",
      "Expert protection and cost-effective fleet operations",
    ],
    benefits: [
      { title: "Customised fleet administration", description: "Enterprise Fleet Administration tailored to how your operation actually runs." },
      { title: "Smart inventory management", description: "Improve product availability and make informed decisions through better inventory control." },
      { title: "Multi-sector supply-chain efficiency", description: "Boost efficiency across pharma, steel, cement, retail, medical and more." },
      { title: "Procurement planning", description: "Ensure equipment and material deliveries arrive on time." },
      { title: "Streamlined deliveries", description: "Simplify deliveries and reduce operational cost." },
      { title: "Enhanced security", description: "We act as vigilant guardians of your cargo with alerts for potential fleet issues around the clock." },
    ],
    icon: "tower",
    image: "/images/products/enterprise-fleet-administration.jpg",
  },
  {
    id: "fuel-management",
    name: "Fuel Management Solutions",
    tagline: "Real-time control over every litre.",
    description:
      "Real-time fuel tracking, inventory management and cost breakdowns at your fingertips. Fully configurable to your requirements and designed to integrate with existing operations for a smooth transition.",
    highlights: [
      "Real-time fuel tracking, inventory management and cost breakdowns",
      "Configurable reports and unplanned-halt identification",
      "User-friendly, cost-effective technology for fuel efficiency",
    ],
    benefits: [
      { title: "Masterful inventory management", description: "Track fuel stock, avoid shortages, optimise procurement and reduce wastage." },
      { title: "Real-time fuel tracking", description: "Know exactly how much fuel is available at any given moment." },
      { title: "Cost breakdowns", description: "Detailed insight into fuel expenses makes it easier to manage cost and find savings." },
      { title: "Configurable reporting", description: "Tailor reports to your needs and analyse the data that matters to you." },
      { title: "User-friendly interface", description: "Designed for ease of use. No technical expertise needed to benefit from it." },
      { title: "Preventing unplanned halts", description: "Identify and stop halts caused by fuel shortages so operations keep running." },
    ],
    icon: "chart",
    image: "/images/products/fuel-management.jpg",
  },
];
