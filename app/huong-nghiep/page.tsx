import ChatBot from "../components/ChatBot";
import KetQuaDaLuu from "../components/KetQuaDaLuu";
import SiteNav from "../components/SiteNav";

export default function HuongNghiepPage() {
  return (
    <div className="relative z-10 flex min-h-dvh flex-col bg-bg text-ink">
      <SiteNav active="huong-nghiep" />

      <main className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col px-4 py-6 sm:px-8 sm:py-8">
        <div className="mb-6 border-b border-line pb-5">
          <p className="sk-hand text-[16px] leading-none text-terracotta">Cú lắng nghe</p>
          <h1 className="mt-2 font-display text-[clamp(1.9rem,3.6vw,2.8rem)] font-semibold leading-tight text-ink">
            Hỏi Cú hướng nghiệp
          </h1>
          <p className="mt-2 max-w-2xl text-[14px] leading-relaxed text-muted">
            Kể cho Cú nghe môn nào giỏi, thích làm gì — Cú gợi ý ngành, khối thi và lộ trình phù hợp với bạn.
          </p>
        </div>
        <ChatBot />
        <div className="mt-6 pb-6">
          <KetQuaDaLuu />
        </div>
      </main>
    </div>
  );
}
