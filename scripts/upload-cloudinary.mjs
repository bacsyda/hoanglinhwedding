// Đẩy ảnh + nhạc trong /public lên Cloudinary (chạy 1 lần trên máy bạn).
//   npm run cloudinary:upload
// Cần trong .env.local: NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET
import { v2 as cloudinary } from "cloudinary";
import { readdir } from "node:fs/promises";
import path from "node:path";

const cloud = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
const folder = process.env.NEXT_PUBLIC_CLOUDINARY_FOLDER || "wedding";
if (!cloud || !process.env.CLOUDINARY_API_KEY || !process.env.CLOUDINARY_API_SECRET) {
  console.error("Thiếu NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME / CLOUDINARY_API_KEY / CLOUDINARY_API_SECRET trong .env.local");
  process.exit(1);
}
cloudinary.config({
  cloud_name: cloud,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
  secure: true,
});

async function walk(dir) {
  const out = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...(await walk(p)));
    else out.push(p);
  }
  return out;
}

const pub = path.resolve("public");
const jobs = [
  ...(await walk(path.join(pub, "images"))).map((f) => ({ f, type: "image" })),
  ...(await walk(path.join(pub, "music"))).map((f) => ({ f, type: "video" })), // âm thanh nằm trong nhóm "video" của Cloudinary
];

let ok = 0;
for (const { f, type } of jobs) {
  const rel = path.relative(pub, f).split(path.sep).join("/"); // images/album/BDC_9865.jpg
  const publicId = `${folder}/${type === "image" ? rel.replace(/\.[^.]+$/, "") : rel.replace(/\.[^.]+$/, "")}`;
  try {
    await cloudinary.uploader.upload(f, {
      public_id: publicId,
      resource_type: type,
      overwrite: true,
      invalidate: true,
    });
    ok++;
    console.log("✓", publicId);
  } catch (e) {
    console.error("✗", rel, e?.message ?? e);
  }
}
console.log(`\nXong: ${ok}/${jobs.length} file.`);
