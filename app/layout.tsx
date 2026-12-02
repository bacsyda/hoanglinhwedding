import type { Metadata, Viewport } from "next";
import "./globals.css";

const title = "Thiệp cưới Diệp Linh & Việt Hoàng";
const description = "Trân trọng kính mời bạn đến chung vui cùng gia đình chúng tôi.";

// Link tuyệt đối cho ảnh OG: ưu tiên NEXT_PUBLIC_SITE_URL, nếu không thì tự lấy domain production của Vercel
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  openGraph: {
    title,
    description,
    type: "website",
    locale: "vi_VN",
    // ảnh OG lấy tự động từ app/opengraph-image.jpg
  },
  twitter: { card: "summary_large_image", title, description },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400&family=Great+Vibes&family=Be+Vietnam+Pro:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&display=swap"
        />
        {/* Chỉ tải đúng glyph 囍 cho phong bao lì xì */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Noto+Serif+SC:wght@900&text=%E5%9B%8D"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
