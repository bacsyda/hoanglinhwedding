import type { Metadata, Viewport } from "next";
import { img } from "@/lib/media";
import "./globals.css";

const title = "Thiệp cưới Diệp Linh & Việt Hoàng";
const description = "Trân trọng kính mời bạn đến chung vui cùng gia đình chúng tôi.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: {
    title,
    description,
    type: "website",
    locale: "vi_VN",
    images: process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME
      ? [{ url: img("images/BDC_9865.jpg", 1200) }]
      : undefined,
  },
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
