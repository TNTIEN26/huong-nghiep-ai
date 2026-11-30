import type { Metadata } from "next";

import MbtiTest from "../components/MbtiTest";
import SiteNav from "../components/SiteNav";

export const metadata: Metadata = {
  title: "Trắc nghiệm tính cách 16 nhóm | Cú Đậu",
  description:
    "Làm trắc nghiệm tính cách ngắn để khám phá 16 nhóm tính cách, điểm mạnh và ngành nghề phù hợp với học sinh cấp 2, cấp 3.",
};

// băng keo washi trên cùng
const BANG_KEO = [
  { left: "-8%", rot: "-5deg", bg: "#f6e3ae", w: "32px" },
  { left: "90%", rot: "5deg", bg: "#dce8d2", w: "24px" },
];

export default async function TracNghiemTinhCachPage({
  searchParams,
}: {
  searchParams: Promise<{ type?: string | string[]; "bat-dau"?: string | string[] }>;
}) {
  const sp = await searchParams;
  const type = typeof sp.type === "string" ? sp.type : undefined;
  const batDau = sp["bat-dau"] === "1";

  return (
    <div className="relative z-10 flex min-h-screen flex-col bg-bg text-ink">
      <SiteNav active="trac-nghiem" />

      {/* băng keo dán trên */}
      <span aria-hidden className="absolute -top-3 left-1/2 -translate-x-1/2 h-6 w-32 rounded-[3px] border border-ink/15 bg-mustard/70 -rotate-5" />
      <span aria-hidden className="absolute -top-3 right-1/2 -translate-x-1/2 h-6 w-24 rounded-[3px] border border-ink/15 bg-pink/60 rotate-5" />

      {/* chấm tròn mờ theo chân */}
      <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 grid grid-cols-2 gap-2 opacity-20 text-brown">
        <span className="text-[20px]">🍎</span>
        <span className="text-[20px]">📓</span>
        <span className="text-[20px]">✎</span>
        <span className="text-[20px]">⭐</span>
      </div>

      <main className="mx-auto w-full max-w-[1100px] flex-1 px-4 py-8 sm:px-8 sm:py-12">
        <MbtiTest initialType={type} autoStart={batDau} />
      </main>
    </div>
  );
}
