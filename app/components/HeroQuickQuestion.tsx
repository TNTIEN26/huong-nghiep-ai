"use client";

import Link from "next/link";
import { useState } from "react";

import { MBTI_QUESTIONS, type MbtiPole } from "@/lib/mbti";
import { DoodleArrow } from "./Doodles";

const CAU_DAU = MBTI_QUESTIONS[0];
const KHOA_LUU = "cudau-mbti-cau1";

export default function HeroQuickQuestion() {
  const [chon, setChon] = useState<MbtiPole | null>(null);

  function chonDapAn(pole: MbtiPole) {
    setChon(pole);
    try {
      sessionStorage.setItem(KHOA_LUU, pole);
    } catch {
      // Trình duyệt chặn sessionStorage: vẫn cho làm bài từ câu 1.
    }
  }

  const href = chon ? "/trac-nghiem-tinh-cach?bat-dau=1" : "/trac-nghiem-tinh-cach";

  return (
    <div className="sk-note p-5 sm:p-6">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <p className="sk-hand text-[16px] leading-none text-brown">01 · Trắc nghiệm tính cách</p>
        <p className="text-[11px] font-medium text-muted">Câu 1 / 20 · khoảng 2 phút</p>
      </div>

      <h2 className="mt-3 font-display text-[21px] font-extrabold leading-snug tracking-[-0.01em] text-ink sm:text-[24px]">
        {CAU_DAU.cau}
      </h2>

      <div role="group" aria-label="Chọn câu trả lời gần với bạn nhất" className="mt-4 grid gap-2.5">
        {[CAU_DAU.a, CAU_DAU.b].map((opt) => {
          const daChon = chon === opt.pole;
          return (
            <button
              key={opt.pole}
              type="button"
              onClick={() => chonDapAn(opt.pole)}
              aria-pressed={daChon}
              className={`flex min-h-[44px] w-full items-center gap-3 rounded-[10px] border px-3 py-2.5 text-left text-[13px] font-semibold leading-snug transition ${
                daChon
                  ? "border-ink bg-bg text-ink"
                  : "border-line bg-surface text-muted hover:border-ink hover:text-ink"
              }`}
            >
              <span aria-hidden className="sk-bubble" data-filled={daChon} />
              <span className="min-w-0">{opt.text}</span>
            </button>
          );
        })}
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
        <Link
          id="bat-dau-trac-nghiem"
          href={href}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-[10px] bg-brown px-4 py-2.5 text-[13px] font-bold text-surface transition hover:bg-ink"
        >
          {chon ? "Làm tiếp 19 câu" : "Bắt đầu bài 20 câu"}
          <span aria-hidden>→</span>
        </Link>
        <Link
          href="/huong-nghiep"
          className="sk-hand inline-flex items-center gap-1 text-[16px] text-brown hover:text-ink"
        >
          hoặc hỏi Cú hướng nghiệp
          <DoodleArrow className="h-4 w-7" />
        </Link>
      </div>

      {chon && (
        <p className="sk-hand mt-3 text-[15px] text-green" aria-live="polite">
          Đã ghi câu 1 — Cú giữ chỗ cho bạn nhé!
        </p>
      )}
    </div>
  );
}
