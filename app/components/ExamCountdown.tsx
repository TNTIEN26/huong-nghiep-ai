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

        {/* HAI CỘT: bên trái đồng hồ đếm ngược, bên phải nút chọn môn */}
        <div className="mt-4 flex flex-col gap-7 lg:flex-row lg:items-start lg:gap-8">
          {/* CỘT TRÁI: ĐỒNG HỒ ĐẾM NGƯỢC */}
          <div className="min-w-0 flex-1">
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

            {/* 4 tờ note thời gian — hàng ngang như cũ */}
            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
              {o.map(([so, label], i) => (
                <div
                  key={label}
                  className="relative rounded-[6px] border border-ink/25 px-2 py-4 text-center shadow-[0_3px_0_rgba(58,49,40,0.12)]"
                  style={{ background: GIAY_NOTE[i].bg, transform: `rotate(${GIAY_NOTE[i].xoay})` }}
                >
                  {/* ghim nhỏ */}
                  <span aria-hidden className="absolute -top-2 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full border border-ink/40 bg-brown" />
                  <p className="so-bang whitespace-nowrap font-display text-[clamp(1.8rem,4vw,2.6rem)] font-semibold leading-none tracking-[-0.03em] text-ink">
                    {so}
                  </p>
                  <p className="sk-hand mt-2 text-[16px] leading-none text-ink">{label}</p>
                </div>
              ))}
            </div>

            <p className="mt-4 sk-hand text-[15px] leading-snug text-muted">
              lịch dự kiến thôi nha — chờ Bộ công bố chính thức Cú sẽ sửa lại liền
            </p>
          </div>

          {/* CỘT PHẢI: NÚT CHỌN KHUNG GIỜ THI */}
          <div className="w-full shrink-0 border-t border-dashed border-ink/30 pt-5 lg:w-[272px] lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">
            <p className="font-display text-[15px] font-semibold leading-tight text-ink">
              Lịch thi tổng quan 2027
            </p>
            <p className="sk-hand mt-1 text-[13px] leading-none text-brown">bấm vào môn để đếm riêng</p>

            <ul className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-1">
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
                      className={`group flex w-full min-h-[48px] items-center gap-2.5 rounded-[6px] border px-2.5 py-2 text-left transition ${
                        active
                          ? "border-ink/45 bg-white shadow-[0_2px_0_rgba(58,49,40,0.14)]"
                          : "border-ink/20 shadow-[0_1.5px_0_rgba(58,49,40,0.08)] hover:-translate-y-0.5 hover:shadow-[0_2px_0_rgba(58,49,40,0.12)]"
                      }`}
                      style={{ backgroundColor: active ? "#ffffff" : mau.bg }}
                    >
                      <span className="sk-hand flex w-[52px] shrink-0 flex-col text-[12.5px] leading-[1.15] text-ink/90">
                        <span className="font-semibold text-ink">{m.ngay.slice(0, 5)}</span>
                        <span>{m.gio}</span>
                      </span>
                      <span className="min-w-0 flex-1 text-[13.5px] font-bold leading-snug text-ink">
                        {m.mon}
                      </span>
                      <span
                        className={`sk-hand shrink-0 text-[11px] leading-none ${active ? "text-brown" : "text-muted"}`}
                        aria-hidden
                      >
                        {active ? (quaRoi ? "✓" : "★") : ""}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
