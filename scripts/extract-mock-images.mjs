// Crops reusable visual regions out of the reference mocks in /mock so the
// site has real-looking placeholder imagery. Replace the outputs in
// /public/images with approved photography when available.
import sharp from "sharp";
import { mkdirSync } from "node:fs";

const M = (n) => `mock/ChatGPT Image Sep 11, 2026, 05_16_2${n}.png`;
const SRC = {
  home: M("6 PM (1)"),
  contact: M("6 PM (2)"),
  solutions: M("7 PM (3)"),
  about: M("8 PM (4)"),
  demo: M("8 PM (5)"),
};

const jobs = [
  // Hero truck (large, from the demo mock)
  { src: SRC.demo, out: "public/images/hero-truck.jpg", region: { left: 0, top: 450, width: 870, height: 400 }, width: 1600 },
  // Solutions hero truck at the loading bay
  { src: SRC.solutions, out: "public/images/solutions-hero.jpg", region: { left: 380, top: 50, width: 372, height: 245 }, width: 1200 },
  // Sealed container with device (contact page)
  { src: SRC.contact, out: "public/images/seal-container.jpg", region: { left: 105, top: 440, width: 630, height: 440 }, width: 1000 },
  // Truck on a mountain road (home company intro)
  { src: SRC.home, out: "public/images/road-dusk.jpg", region: { left: 430, top: 1500, width: 424, height: 150 }, width: 1000 },
  // Company building placeholder (about)
  { src: SRC.about, out: "public/images/company-building.jpg", region: { left: 513, top: 70, width: 472, height: 200 }, width: 1000 },
  // Route use cases (solutions)
  { src: SRC.solutions, out: "public/images/routes/port-to-plant.jpg", region: { left: 45, top: 1275, width: 385, height: 180 }, width: 900 },
  { src: SRC.solutions, out: "public/images/routes/mine-to-plant.jpg", region: { left: 447, top: 1275, width: 385, height: 180 }, width: 900 },
  // Industry tiles (small in the mock; upscaled + softened, used behind overlays)
  { src: SRC.home, out: "public/images/industries/mining.jpg", region: { left: 41, top: 1150, width: 145, height: 82 }, width: 600 },
  { src: SRC.home, out: "public/images/industries/steel.jpg", region: { left: 198, top: 1150, width: 145, height: 82 }, width: 600 },
  { src: SRC.home, out: "public/images/industries/cement.jpg", region: { left: 356, top: 1150, width: 145, height: 82 }, width: 600 },
  { src: SRC.home, out: "public/images/industries/manufacturing.jpg", region: { left: 513, top: 1150, width: 145, height: 82 }, width: 600 },
  { src: SRC.home, out: "public/images/industries/bulk-cargo.jpg", region: { left: 670, top: 1150, width: 145, height: 82 }, width: 600 },
];

mkdirSync("public/images/industries", { recursive: true });
mkdirSync("public/images/routes", { recursive: true });

for (const job of jobs) {
  const meta = await sharp(job.src).metadata();
  const r = job.region;
  const region = {
    left: Math.max(0, r.left),
    top: Math.max(0, r.top),
    width: Math.min(r.width, meta.width - r.left),
    height: Math.min(r.height, meta.height - r.top),
  };
  await sharp(job.src)
    .extract(region)
    .resize({ width: job.width, kernel: "lanczos3" })
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile(job.out);
  console.log("wrote", job.out);
}
