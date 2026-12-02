/**
 * Link ảnh/nhạc.
 * - Có NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME  -> lấy từ Cloudinary (tự nén f_auto,q_auto).
 * - Chưa có                               -> dùng file trong /public (để chạy thử trên máy).
 * `path` luôn là đường dẫn tương đối trong /public, ví dụ "images/album/BDC_9865.jpg".
 */
const cloud = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
const folder = process.env.NEXT_PUBLIC_CLOUDINARY_FOLDER || "wedding";

export function img(path: string, width?: number): string {
  if (!cloud) return `/${path}`;
  const id = path.replace(/\.[a-z0-9]+$/i, "");
  const t = ["f_auto", "q_auto", width ? `w_${width},c_limit` : ""].filter(Boolean).join(",");
  return `https://res.cloudinary.com/${cloud}/image/upload/${t}/${folder}/${id}`;
}

export function audio(path: string): string {
  if (!cloud) return `/${path}`;
  return `https://res.cloudinary.com/${cloud}/video/upload/${folder}/${path}`;
}
