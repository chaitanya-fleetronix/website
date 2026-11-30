import type { SelectOption } from "@/types";

export const industryOptions: SelectOption[] = [
  { value: "construction-cement", label: "Construction & cement" },
  { value: "steel", label: "Steel & TMT manufacturing" },
  { value: "oil-gas-mining", label: "Oil, gas & mining" },
  { value: "cargo-logistics", label: "Cargo & logistics" },
  { value: "agriculture", label: "Agriculture" },
  { value: "manufacturing", label: "Manufacturing" },
  { value: "transporter", label: "Transport / logistics services" },
  { value: "other", label: "Other" },
];

export const areaOfInterestOptions: SelectOption[] = [
  { value: "sealing", label: "Cargo protection and sealing" },
  { value: "tracking", label: "Vehicle tracking" },
  { value: "control-tower", label: "Control-tower monitoring" },
  { value: "analytics", label: "Analytics and reporting" },
  { value: "fleet-administration", label: "Enterprise fleet administration" },
  { value: "fuel-management", label: "Fuel management" },
  { value: "integration", label: "Integration" },
  { value: "partnership", label: "Partnership" },
  { value: "other", label: "Other" },
];

export const demoFeatureOptions: SelectOption[] = [
  { value: "sealing", label: "Sealing workflows" },
  { value: "tracking", label: "Real-time tracking" },
  { value: "alerts", label: "Alerts and escalation" },
  { value: "control-tower", label: "Control-tower visibility" },
  { value: "reporting", label: "Performance reporting" },
];

export const timeWindowOptions: SelectOption[] = [
  { value: "morning", label: "Morning (09:00–12:00)" },
  { value: "midday", label: "Midday (12:00–15:00)" },
  { value: "afternoon", label: "Afternoon (15:00–18:00)" },
];

export const timeZoneOptions: SelectOption[] = [
  { value: "Asia/Kolkata", label: "India Standard Time (IST, UTC+5:30)" },
  { value: "Asia/Dubai", label: "Gulf Standard Time (GST, UTC+4)" },
  { value: "Asia/Singapore", label: "Singapore Time (SGT, UTC+8)" },
  { value: "Europe/London", label: "United Kingdom (GMT/BST)" },
  { value: "Europe/Berlin", label: "Central European Time (CET/CEST)" },
  { value: "America/New_York", label: "US Eastern Time (ET)" },
  { value: "Australia/Sydney", label: "Australian Eastern Time (AET)" },
  { value: "other", label: "Other (mention in notes)" },
];

export const enquiryForm = {
  heading: "Tell Us About Your Logistics Requirements",
  intro: "Help us understand your needs and our team will get back to you.",
  submitLabel: "Submit Enquiry",
  successMessage:
    "Thank you for contacting Fleetronix. Our team will review your requirements and get in touch.",
};

export const demoForm = {
  heading: "Request your demo",
  intro: "Tell us about your operation and when you would like to see the platform.",
  submitLabel: "Request a Demo",
  successMessage:
    "Your demo request has been received. Our team will contact you to confirm a suitable date and time.",
  scheduleNote: "Preferred dates and times are subject to confirmation.",
};

export const demoOverview = {
  headline: "See Fleetronix in Action",
  supporting:
    "A walkthrough tailored to your operation. We will show how sealing, tracking, alerts, control-tower visibility and reporting work together on a real trip.",
  covers: [
    { icon: "box", label: "Cargo sealing workflows" },
    { icon: "pin", label: "Real-time tracking" },
    { icon: "bell", label: "Alerts and escalation" },
    { icon: "monitor", label: "Control-tower visibility" },
    { icon: "chart", label: "Performance reporting" },
  ],
  expectations: [
    "Around 45 minutes, online, with our product and operations team.",
    "We start with your routes, materials and vehicle mix, then walk through a trip end to end.",
    "Bring the questions your plant, security and procurement teams would ask.",
  ],
} as const;

/** Common questions shown as expandable items on the Book a Demo page. */
export const demoFaq = [
  {
    question: "Do we need to install anything before the demo?",
    answer:
      "No. The demo runs online using our environment. If you would like to see it with your own routes or materials, mention them in the notes and we will prepare relevant examples.",
  },
  {
    question: "Can market (hired) vehicles be tracked without a GPS device?",
    answer:
      "Yes. Alongside GPS devices on owned and contracted fleets, Fleetronix supports SIM-based consent tracking for market vehicles. We will show both during the demo.",
  },
  {
    question: "Who should join from our side?",
    answer:
      "Typically the people responsible for logistics, plant security and procurement. Each sees a different part of the workflow, and the demo covers all three.",
  },
  {
    question: "Is the preferred date a confirmed booking?",
    answer:
      "No. The date and time you enter are preferences. Our team will contact you to confirm a slot that works for everyone.",
  },
] as const;
