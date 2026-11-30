// Softens slogan text baked into the AI-generated placeholder imagery so it
// does not compete with real page copy. Remove once approved photography
// replaces the files in /public/images.
import sharp from "sharp";
import { renameSync } from "node:fs";

const jobs = [
  {
    src: "public/images/hero-truck.jpg",
    regions: [
      { left: 250, top: 220, width: 320, height: 180 }, // trailer slogan
      { left: 1120, top: 90, width: 240, height: 200 }, // wall slogan
    ],
  },
];

for (const job of jobs) {
  const meta = await sharp(job.src).metadata();
  const buf = await sharp(job.src).toBuffer();
  const patches = [];
  for (const r of job.regions) {
    const region = {
      left: r.left,
      top: r.top,
      width: Math.min(r.width, meta.width - r.left),
      height: Math.min(r.height, meta.height - r.top),
    };
    const patch = await sharp(buf).extract(region).blur(28).modulate({ brightness: 0.92 }).toBuffer();
    patches.push({ input: patch, left: region.left, top: region.top });
  }
  const tmp = job.src.replace(/\.jpg$/, ".tmp.jpg");
  await sharp(buf).composite(patches).jpeg({ quality: 82, mozjpeg: true }).toFile(tmp);
  renameSync(tmp, job.src);
  console.log("patched", job.src, meta.width, meta.height);
}
