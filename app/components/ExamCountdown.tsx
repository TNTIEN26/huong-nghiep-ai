"use client";

import { useEffect, useState, useSyncExternalStore } from "react";

import { LICH_THI_2027 } from "@/lib/lich-thi";

const lichThi = LICH_THI_2027;

function pad(n: number) {
  return String(Math.max(0, n)).padStart(2, "0");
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
      <div className="grid items-start gap-9 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
        <div>
          <h3 className="font-display text-[1.25rem] font-extrabold leading-snug tracking-[-0.01em] text-ink sm:text-[1.45rem]">
            Thời gian dự kiến thi tốt nghiệp THPT 2027
          </h3>
          <p className="mt-2 text-[13px] text-muted">
            {daThiXong ? (
              <>
                <span className="font-bold text-ink">{dangXem.mon}</span> đã kết thúc.
              </>
            ) : (
              <>
                Thời gian còn lại: <span className="font-bold text-brown">{dangXem.mon}</span>
              </>
            )}
          </p>

          <div className="mt-5 grid grid-cols-2 overflow-hidden rounded-[14px] border border-line bg-surface min-[420px]:grid-cols-4">
            {o.map(([so, label], i) => (
              <div
                key={label}
                className={`px-1 py-4 text-center sm:py-6 ${i > 0 ? "border-l border-line" : ""} ${i > 1 ? "max-[419px]:border-t max-[419px]:border-line" : ""}`}
              >
                <p className="so-bang whitespace-nowrap font-display text-[clamp(1.75rem,4vw,2.6rem)] font-black leading-none tracking-[-0.04em] text-ink">
                  {so}
                </p>
                <p className="sk-hand mt-2 text-[15px] leading-none text-brown">{label}</p>
              </div>
            ))}
          </div>

          <p className="mt-4 text-[12px] leading-relaxed text-muted">
            Lịch trên là dự kiến theo khung các năm gần đây. Lịch chính thức chờ Bộ Giáo dục và Đào
            tạo công bố.
          </p>
        </div>

        <div>
          <div className="flex items-baseline justify-between gap-3 border-b-2 border-ink pb-2">
            <p className="font-display text-[16px] font-extrabold tracking-[-0.01em] text-ink">
              Lịch thi tổng quan 2027
            </p>
            <p className="sk-hand text-[15px] leading-none text-brown">bấm để xem riêng</p>
          </div>

          <ul>
            {lichThi.map((m) => {
              const active = dangXem.mon === m.mon;
              const quaRoi = daMount && m.at <= now;
              return (
                <li key={m.mon}>
                  <button
                    type="button"
                    onClick={() => setChon(m.mon)}
                    aria-pressed={active}
                    className={`grid w-full grid-cols-[auto_1fr_auto] items-center gap-3 border-b border-l-4 border-line px-3 py-3 text-left transition ${
                      active ? "border-l-brown bg-surface" : "border-l-transparent hover:bg-surface"
                    }`}
                  >
                    <span className="text-[11px] font-medium uppercase leading-tight text-muted">
                      {m.ngay}
                      <br />
                      {m.gio}
                    </span>
                    <span className="min-w-0 text-[13px] font-bold leading-snug text-ink">
                      {m.mon}
                    </span>
                    <span className={`sk-hand text-right text-[14px] leading-none ${active ? "text-brown" : "text-muted"}`}>
                      {active ? (quaRoi ? "đã xong" : "đang đếm") : ""}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>

          <p className="mt-3 text-[12px] leading-relaxed text-muted">
            Mốc giờ là giờ dự kiến. Ngày thi có thể thay đổi khi Bộ công bố lịch chính thức.
          </p>
        </div>
      </div>
    </section>
  );
}
