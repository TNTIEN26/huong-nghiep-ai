"use client";

import Image from "next/image";
import { useState } from "react";

import tinTucData from "@/data/tin-tuc.json";

type Tin = { tieuDe: string; moTa: string; href: string; anh: string };
type Nhom = { nhom: string; tin: Tin[] };

const TABS = tinTucData as Nhom[];

/** Bỏ ký hiệu trang trí ở đầu tiêu đề tin nguồn. */
function sachTieuDe(tieuDe: string) {
  return tieuDe.replace(/^[^\p{L}\p{N}]+/u, "").trim();
}

export default function TinTuc() {
  const [tab, setTab] = useState(0);

  return (
    <div>
      <div className="khong-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 pb-3 sm:mx-0 sm:flex-wrap sm:px-0">
        {TABS.map((t, i) => (
          <button
            key={t.nhom}
            type="button"
            onClick={() => setTab(i)}
            aria-pressed={tab === i}
            className={`shrink-0 rounded-[10px] border px-3.5 py-2 text-[12px] font-semibold transition ${
              tab === i
                ? "border-brown bg-brown text-surface"
                : "border-line bg-surface text-muted hover:border-ink hover:text-ink"
            }`}
          >
            {t.nhom}
          </button>
        ))}
      </div>

      <div key={tab} className="spot-hien divide-y divide-line border-t border-line">
        {TABS[tab].tin.map((tin, i) => (
          <a
            key={tin.href}
            href={tin.href}
            target="_blank"
            rel="noreferrer"
            className="group grid grid-cols-[80px_1fr_auto] items-start gap-3 py-4 sm:grid-cols-[124px_1fr_auto] sm:gap-4"
          >
            <span className="relative aspect-[4/3] overflow-hidden rounded-[8px] border border-line bg-bg">
              {tin.anh ? (
                <Image
                  src={tin.anh}
                  alt=""
                  width={160}
                  height={120}
                  sizes="(max-width: 640px) 80px, 124px"
                  className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]"
                />
              ) : (
                <span className="flex h-full w-full items-center justify-center font-display text-base font-black text-ink/20">
                  CÚ
                </span>
              )}
            </span>

            <span className="min-w-0">
              <span className="sk-hand block text-[15px] leading-none text-brown">
                Tin {String(i + 1).padStart(2, "0")}
              </span>
              <span className="mt-1.5 block font-display text-[16px] font-bold leading-snug tracking-[-0.01em] text-ink transition group-hover:text-brown sm:text-[17px]">
                {sachTieuDe(tin.tieuDe)}
              </span>
              <span className="mt-1 hidden text-[12px] leading-relaxed text-muted sm:line-clamp-2 sm:block">
                {tin.moTa}
              </span>
            </span>

            <span aria-hidden className="self-center text-brown transition group-hover:translate-x-0.5">
              →
            </span>
          </a>
        ))}
      </div>
    </div>
  );
}
