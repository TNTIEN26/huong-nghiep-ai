import type { Metadata } from "next";
import { Be_Vietnam_Pro, Playfair_Display, Patrick_Hand } from "next/font/google";
import "katex/dist/katex.min.css";
import "./globals.css";

// Be Vietnam Pro: nội dung tiếng Việt, dễ đọc.
const beVietnam = Be_Vietnam_Pro({
  variable: "--font-be-vietnam-pro",
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

// Playfair Display: tiêu đề serif ấm, có subset tiếng Việt.
const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

// Patrick Hand: ghi chú viết tay ngắn (annotation), có subset tiếng Việt.
const patrickHand = Patrick_Hand({
  variable: "--font-patrick-hand",
  subsets: ["latin", "vietnamese"],
  weight: "400",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Cú Đậu — Trợ lý AI định hướng nghề nghiệp & chọn khối thi",
  description:
    "20 câu trắc nghiệm tính cách, tra cứu 1.129 ngành và 282 trường, tính điểm học bạ và đếm ngược kỳ thi tốt nghiệp THPT 2027.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="vi"
      data-type="software"
      data-radius="round"
      className={`${beVietnam.variable} ${playfair.variable} ${patrickHand.variable} h-full antialiased`}
    >
      <head>
        <meta name="page-type" content="software" />
        <meta name="site-kind" content="software" />
        <meta name="theme-color" content="#f7f0e4" />
      </head>
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}