# Thiệp cưới Diệp Linh & Việt Hoàng — Next.js

Next.js (App Router) + Postgres (Neon) + Cloudinary, deploy trên Vercel.

## Cấu trúc

| Đường dẫn | Việc |
|---|---|
| `app/page.tsx` | Trang thiệp (chuyển từ `index.html`) |
| `components/Rsvp.tsx` | Form + **danh sách lời chúc hiện ngoài thiệp** (ảnh 2) |
| `app/admin/page.tsx` | **Trang tổng hợp** `/admin` (ảnh 1): thống kê, tab Tất cả/Tham dự/Không, xoá, xuất CSV |
| `app/api/rsvp` | Nhận form, lưu Postgres |
| `app/api/wishes` | Trả danh sách lời chúc công khai |
| `app/api/view` | Đếm lượt xem |
| `proxy.ts` | Khoá `/admin` bằng mật khẩu (Basic Auth) |
| `lib/config.ts` | Ngày cưới, danh sách ảnh album, tài khoản nhận quà, link bản đồ |
| `lib/media.ts` | Tạo link ảnh/nhạc: có Cloudinary thì dùng Cloudinary, chưa có thì dùng `/public` |
| `app/icon.png`, `apple-icon.png`, `favicon.ico`, `opengraph-image.jpg`, `twitter-image.jpg` | Favicon + ảnh xem trước khi chia sẻ link (Zalo/Facebook/iMessage). Thay file cùng tên là đổi ảnh |
| `scripts/upload-cloudinary.mjs` | Đẩy `public/images` + `public/music` lên Cloudinary |

Bảng Postgres (`rsvps`, `stats`) **tự được tạo** ở lần gọi API đầu tiên, không cần chạy migration.

## Chạy thử trên máy

```bash
npm install
cp .env.example .env.local   # điền DATABASE_URL, ADMIN_PASSWORD
npm run dev
```
Chưa điền Cloudinary vẫn chạy được (ảnh lấy từ `public/`). Chưa có `DATABASE_URL` thì thiệp vẫn hiện, chỉ form/admin báo lỗi.

## Deploy

1. **Cloudinary**: tạo tài khoản → lấy Cloud name, API Key, API Secret → điền vào `.env.local`, rồi:
   ```bash
   npm run cloudinary:upload
   ```
   Sau khi upload xong có thể xoá `public/images` và `public/music` cho repo nhẹ (đừng xoá `public/fonts`).
2. **GitHub**: đẩy project lên một repo.
3. **Vercel**: Add New → Project → chọn repo.
4. Trong project Vercel: **Storage → Create → Neon (Postgres)** → Connect. Vercel tự thêm `DATABASE_URL`.
5. **Settings → Environment Variables**, thêm:
   - `ADMIN_PASSWORD` (mật khẩu vào `/admin`)
   - `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME`
   - `NEXT_PUBLIC_CLOUDINARY_FOLDER` = `wedding`
   - `NEXT_PUBLIC_SITE_URL` = domain thật nếu bạn gắn domain riêng (ảnh OG dùng link này)
   (Không cần đưa `CLOUDINARY_API_KEY/SECRET` lên Vercel.)
6. Deploy / Redeploy. Vào `https://<domain>/admin`, user nhập gì cũng được, mật khẩu là `ADMIN_PASSWORD`.

## Lưu ý

- Lời chúc hiện ngoài thiệp gồm: người chọn "tham dự" **hoặc** người có để lại lời nhắn. Ai chọn "không tham dự" mà không viết gì thì không hiện công khai (vẫn thấy ở `/admin`).
- Muốn ẩn lời chúc không phù hợp: vào `/admin` bấm ✕ để xoá.
- Số điện thoại 2 nút "Gọi điện" chỉnh ngay ở `/admin` (ô "Số điện thoại nút Gọi điện"). Chưa nhập thì nút tự ẩn.
