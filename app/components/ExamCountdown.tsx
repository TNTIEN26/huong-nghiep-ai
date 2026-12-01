"use client";

import { useEffect, useState, useSyncExternalStore } from "react";

import { LICH_THI_2027 } from "@/lib/lich-thi";

const lichThi = LICH_THI_2027;

function pad(n: number) {
  return String(Math.max(0, n)).padStart(2, "0");
}

/* Kẻ ô cho bảng đếm: mỗi cột có vạch mảnh như bảng in */
const VACH = [
  "",
  "border-l border-ink/20",
  "border-t border-ink/20 sm:border-t-0 sm:border-l",
  "border-l border-t border-ink/20 sm:border-t-0",
];

function ButChim() {
  return (
    <svg aria-hidden viewBox="0 0 40 24" className="h-5 w-9 text-brown" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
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
      <div className="rounded-[6px] border-[1.5px] border-ink/45 px-4 py-5 sm:px-7 sm:py-6">
        {/* Mép trên: nhãn sổ + lời nhắn tay */}
        <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-ink/15 pb-3">
          <p className="sk-hand text-[16px] leading-none text-brown">Cú ghi vào sổ:</p>
          <div className="flex items-center gap-2 text-muted">
            <span className="sk-hand text-[13.5px] leading-none">đếm cùng Cú nha</span>
            <ButChim />
          </div>
        </div>

        <div className="mt-5 flex flex-col gap-6 lg:flex-row lg:items-start lg:gap-0">
          {/* TRÁI: đồng hồ đếm ngược */}
          <div className="min-w-0 flex-1 lg:pr-7">
            <p className="max-w-[42ch] font-display text-[clamp(1.3rem,2.7vw,1.7rem)] font-semibold leading-[1.35] text-ink">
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

            {/* Bảng số: 4 cột, vạch kẻ mảnh như lịch in */}
            <div className="mt-4 border-y border-ink/25 bg-paper-2/70">
              <div className="grid grid-cols-2 sm:grid-cols-4">
                {o.map(([so, label], i) => (
                  <div
                    key={label}
                    className={`px-2 py-4 text-center sm:py-5 ${VACH[i]}`}
                  >
                    <p className="so-bang font-display text-[clamp(2rem,3.8vw,2.7rem)] font-semibold leading-none text-ink">
                      {so}
                    </p>
                    <p className="sk-hand mt-1.5 text-[14px] leading-none text-brown">{label}</p>
                  </div>
                ))}
              </div>
            </div>

            <p className="sk-hand mt-3 text-[14px] leading-snug text-muted">
              lịch dự kiến thôi nha — chờ Bộ công bố chính thức Cú sẽ sửa lại liền
            </p>
          </div>

          {/* PHẢI: danh sách môn, ngăn bằng đường kẻ mảnh */}
          <div className="w-full shrink-0 border-t border-ink/25 pt-4 lg:w-[264px] lg:border-l lg:border-t-0 lg:pl-7 lg:pt-0">
            <p className="font-display text-[15px] font-semibold leading-tight text-ink">
              Lịch thi tổng quan 2027
            </p>
            <p className="sk-hand mt-1 text-[13px] leading-none text-brown">bấm vào môn để đếm riêng</p>

            <ul className="mt-2 divide-y divide-ink/12">
              {lichThi.map((m) => {
                const active = dangXem.mon === m.mon;
                const quaRoi = daMount && m.at <= now;
                return (
                  <li key={m.mon}>
                    <button
                      type="button"
                      onClick={() => setChon(m.mon)}
                      aria-pressed={active}
                      className={`group relative flex w-full items-center gap-3 py-2.5 pl-2 pr-1 text-left transition ${
                        active ? "" : "hover:bg-paper-2"
                      }`}
                      style={active ? { backgroundColor: "rgba(232,184,75,0.16)" } : undefined}
                    >
                      {active && (
                        <span aria-hidden className="absolute inset-y-1.5 left-0 w-[3px] rounded-full bg-mustard" />
                      )}
                      <span className="sk-hand flex w-[48px] shrink-0 flex-col text-[12.5px] leading-[1.2] text-ink/80">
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
