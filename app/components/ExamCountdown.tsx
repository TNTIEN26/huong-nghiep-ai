"use client";

import { useEffect, useState, useSyncExternalStore } from "react";

import { LICH_THI_2027 } from "@/lib/lich-thi";

const lichThi = LICH_THI_2027;

function pad(n: number) {
  return String(Math.max(0, n)).padStart(2, "0");
}

/* Giấy note dán trên bảng — mỗi tờ hơi xoay một góc */
const GIAY_NOTE = [
  { bg: "#f6e3ae", xoay: "-2deg" },
  { bg: "#dce8d2", xoay: "1.5deg" },
  { bg: "#dae5f2", xoay: "-1deg" },
  { bg: "#f5dad6", xoay: "2deg" },
];

function ButChim() {
  return (
    <svg aria-hidden viewBox="0 0 40 24" className="h-6 w-10 text-brown" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 18c6-9 16-13 28-12" />
      <path d="M28 3l9 3-6 7" />
    </svg>
  );
}

export default function ExamCountdown() {
  const daMount = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
  const [now, setNow] = useState<number>(() => Date.now());
  const [chon, setChon] = useState<string | null>(null);

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  const t = daMount ? now : 0;
  const sapToi = lichThi.find((m) => t < m.at) ?? null;
  const dangXem = lichThi.find((m) => m.mon === chon) ?? sapToi ?? lichThi[0];
  const daThiXong = daMount && dangXem.at <= now;
  const diff = daMount ? Math.max(0, dangXem.at - now) : 0;

  const ngay = Math.floor(diff / 86_400_000);
  const gio = Math.floor((diff % 86_400_000) / 3_600_000);
  const phut = Math.floor((diff % 3_600_000) / 60_000);
  const giay = Math.floor((diff % 60_000) / 1000);

  const o: [string, string][] = !daMount
    ? [
        ["---", "Ngày"],
        ["--", "Giờ"],
        ["--", "Phút"],
        ["--", "Giây"],
      ]
    : [
        [String(ngay).padStart(3, "0"), "Ngày"],
        [pad(gio), "Giờ"],
        [pad(phut), "Phút"],
        [pad(giay), "Giây"],
      ];

  return (
    <section aria-label="Đếm ngược kỳ thi" className="w-full">
      {/* BẢNG NOTE */}
      <div className="relative sk-grid rounded-[18px] border-[2px] border-ink/70 px-4 py-6 sm:px-8 sm:py-8">
        {/* băng keo dán góc */}
        <span aria-hidden className="absolute -top-3 left-6 h-6 w-20 -rotate-6 rounded-[2px] bg-mustard/70 border border-ink/15" />
        <span aria-hidden className="absolute -top-3 right-8 h-6 w-16 rotate-6 rounded-[2px] bg-pink/60 border border-ink/15" />

        {/* HEADER */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <p className="sk-hand text-[17px] leading-none text-brown">Cú ghi vào sổ:</p>
          <div className="flex items-center gap-2 text-muted">
            <span className="sk-hand text-[14px] leading-none">đếm cùng Cú nha</span>
            <ButChim />
          </div>
        </div>

        {/* HAI CỘT: bên trái lịch thi, bên phải đồng hồ */}
        <div className="flex flex-col sm:flex-row gap-6">
          {/* CỘT TRÁI: LỊCH THI TỔNG QUAN */}
          <div className="flex-1 min-w-0">
            <div className="flex items-baseline justify-between gap-3 mb-3">
              <p className="font-display text-[17px] font-semibold text-ink">Lịch thi tổng quan 2027</p>
              <p className="sk-hand text-[15px] leading-none text-brown">bấm vào môn để đếm riêng</p>
            </div>

            <ul className="grid gap-2.5 sm:grid-cols-2">
              {lichThi.map((m, i) => {
                const active = dangXem.mon === m.mon;
                const quaRoi = daMount && m.at <= now;
                const mau = GIAY_NOTE[i % GIAY_NOTE.length];
                return (
                  <li key={m.mon}>
                    <button
                      type="button"
                      onClick={() => setChon(m.mon)}
                      aria-pressed={active}
                      className={`relative group flex flex-col items-start gap-1.5 rounded-[6px] border border-ink/20 px-3 py-3 text-left transition shadow-[0_2px_0_rgba(58,49,40,0.08)] ${
                        active
                          ? "bg-surface shadow-[0_2px_0_rgba(58,49,40,0.14)]"
                          : "bg-surface/50 hover:bg-surface hover:-translate-y-0.5"
                      }`}
                      style={{
                        backgroundColor: active ? "#ffffff" : mau.bg,
                        transform: active ? "none" : `rotate(${mau.xoay})`,
                      }}
                    >
                      {/* ghim nhỏ */}
                      <span aria-hidden className="absolute -top-1.5 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full border border-ink/30 bg-brown" />
                      <div className="flex items-center gap-2">
                        <span className="sk-hand w-[48px] shrink-0 text-[13px] leading-tight text-brown">
                          {m.ngay}
                          <br />
                          {m.gio}
                        </span>
                        <span className="min-w-0 flex-1 text-[14px] font-bold leading-snug text-ink group-hover:text-ink">
                          {m.mon}
                        </span>
                        <span
                          className={`sk-hand text-[13px] leading-none ${active ? "text-brown" : "text-muted"}`}
                          aria-hidden
                        >
                          {active ? (quaRoi ? "✓ xong" : "★ đang đếm") : ""}
                        </span>
                      </div>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* CỘT PHẢI: ĐỒNG HỒ ĐẾM NGƯỢC (giấy note thời gian) */}
          <div className="flex-1 min-w-0 flex flex-col gap-4">
            <p className="font-display text-[clamp(1.35rem,3vw,1.9rem)] font-semibold leading-snug text-ink">
              {daThiXong ? (
                <>
                  <span className="text-brown">{dangXem.mon}</span> đã kết thúc rồi
                </>
              ) : (
                <>
                  Còn <span className="text-brown">{dangXem.mon}</span> nữa là đến ngày thi
                </>
              )}
            </p>

            {/* 4 tờ note thời gian — xếp cột dọc như thẻ đánh dấu trang */}
            <div className="flex flex-col gap-3">
              {o.map(([so, label], i) => {
                const mau = GIAY_NOTE[i].bg;
                return (
                  <div
                    key={label}
                    className="relative flex items-center gap-2 rounded-[6px] border border-ink/25 px-3 py-3 shadow-[0_3px_0_rgba(58,49,40,0.12)] max-w-xs sm:max-w-md"
                    style={{ background: mau }}
                  >
                    {/* tab bookmark突起 */}
                    <span aria-hidden className="absolute -top-2 left-2 h-3 w-8 rounded-t-[6px] border-l border-r border-ink/25" style={{ backgroundColor: mau }} />
                    {/* ghim nhỏ */}
                    <span aria-hidden className="absolute -top-2 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full border border-ink/30 bg-brown" />
                    <div className="flex flex-col items-center text-center w-full">
                      <p className="so-bang whitespace-nowrap font-display text-[clamp(1.8rem,4vw,2.6rem)] font-semibold leading-none tracking-[-0.03em] text-ink">
                        {so}
                      </p>
                      <p className="sk-hand mt-1 text-[16px] leading-none text-ink">{label}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <p className="mt-6 sk-hand text-[15px] leading-snug text-muted">
          lịch dự kiến thôi nha — chờ Bộ công bố chính thức Cú sẽ sửa lại liền
        </p>
      </div>
    </section>
  );
}
