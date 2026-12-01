"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

import MascotOwl from "./MascotOwl";
import { DoodleUnderline } from "./Doodles";

type MucNav = "trang-chu" | "tinh-diem" | "huong-nghiep" | "tra-cuu" | "trac-nghiem";

const CAC_MUC: { id: Exclude<MucNav, "tra-cuu">; ten: string; href: string }[] = [
  { id: "trang-chu", ten: "Trang chủ", href: "/" },
  { id: "huong-nghiep", ten: "Hướng nghiệp", href: "/huong-nghiep" },
  { id: "trac-nghiem", ten: "Tính cách", href: "/trac-nghiem-tinh-cach" },
  { id: "tinh-diem", ten: "Tính điểm", href: "/tinh-diem" },
];

const TRA_CUU: { ten: string; href: string; moTa: string }[] = [
  { ten: "Tra cứu ngành học", href: "/tra-cuu/nganh", moTa: "1.129 ngành · trường, điểm chuẩn, tổ hợp" },
  { ten: "Tra cứu đề án tuyển sinh", href: "/tra-cuu/de-an", moTa: "282 trường · đề án, điểm chuẩn" },
  { ten: "Tra cứu tổ hợp môn", href: "/tra-cuu/to-hop", moTa: "298 tổ hợp · mã khối, môn thi" },
];

export default function SiteNav({ active }: { active?: MucNav }) {
  const [moTraCuu, setMoTraCuu] = useState(false);
  const [an, setAn] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    function ngoai(e: MouseEvent | TouchEvent) {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setMoTraCuu(false);
    }
    function esc(e: KeyboardEvent) {
      if (e.key === "Escape") setMoTraCuu(false);
    }
    document.addEventListener("mousedown", ngoai);
    document.addEventListener("touchstart", ngoai);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("mousedown", ngoai);
      document.removeEventListener("touchstart", ngoai);
      document.removeEventListener("keydown", esc);
    };
  }, []);

  useEffect(() => {
    const lastY = new WeakMap<object, number>();
    let dangAn = false;
    let khoaDen = 0;
    document.documentElement.style.overflowAnchor = "none";
    function datAn(v: boolean) {
      if (v === dangAn) return;
      dangAn = v;
      khoaDen = performance.now() + 400;
      setAn(v);
      if (v) setMoTraCuu(false);
      document.documentElement.dataset.navAn = v ? "true" : "false";
    }
    function onScroll(e: Event) {
      if (!window.matchMedia("(max-width: 767px)").matches) {
        datAn(false);
        return;
      }
      if (performance.now() < khoaDen) return;
      const t = e.target;
      const el = t instanceof Element ? t : null;
      const key: object = el ?? document;
      const y = el ? el.scrollTop : Math.max(window.scrollY, 0);
      const truoc = lastY.get(key) ?? 0;
      const dy = y - truoc;
      if (dy === 0) return;
      if (y < 24) {
        datAn(false);
        lastY.set(key, y);
      } else if (dy > 12) {
        datAn(true);
        lastY.set(key, y);
      } else if (dy < -8) {
        datAn(false);
        lastY.set(key, y);
      } else if (Math.abs(dy) > 12) {
        lastY.set(key, y);
      }
    }
    document.addEventListener("scroll", onScroll, { passive: true, capture: true });
    return () => {
      document.removeEventListener("scroll", onScroll, { capture: true });
      delete document.documentElement.dataset.navAn;
      document.documentElement.style.overflowAnchor = "";
    };
  }, []);

  const chung =
    "relative flex min-h-[44px] cursor-pointer items-center justify-center whitespace-nowrap px-0.5 text-center text-[10px] font-semibold leading-none transition max-[359px]:text-[9px] md:min-h-0 md:px-4 md:py-2 md:text-[14px]";
  const thuong = `${chung} text-muted hover:text-ink`;
  const dangXem = `${chung} text-ink`;

  return (
    <nav ref={navRef} className="sticky top-0 z-50 border-b-2 border-line bg-bg">
      <div
        className={`mx-auto flex w-full max-w-[1240px] flex-col px-3 transition-[padding] duration-300 sm:px-6 md:flex-row md:items-center md:gap-7 md:py-2.5 ${
          an ? "gap-0 py-2" : "gap-1 pb-2 pt-2"
        }`}
      >
        <Link
          href="/"
          onClick={() => setMoTraCuu(false)}
          className="flex shrink-0 items-center justify-center gap-2 self-center font-display text-[15px] font-black tracking-[-0.01em] text-ink md:self-auto"
        >
          <MascotOwl className="h-7 w-7 md:h-8 md:w-8" bay={false} />
          <span>CÚ ĐẬU</span>
          <span aria-hidden className="sk-hand hidden text-[13px] text-brown sm:inline">
            · sổ tay
          </span>
        </Link>

        <div
          className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out md:flex md:flex-1 md:grid-rows-none md:opacity-100 ${
            an ? "grid-rows-[0fr] opacity-0" : "grid-rows-[1fr] opacity-100"
          }`}
        >
          <div
            inert={an}
            className={`flex min-h-0 items-center justify-between gap-0.5 md:flex md:flex-1 md:items-center md:justify-end md:gap-7 md:overflow-visible ${
              an ? "overflow-hidden" : "overflow-visible"
            }`}
          >
            {CAC_MUC.map((m) =>
              active === m.id ? (
                <Link key={m.id} href={m.href} aria-current="page" className={dangXem}>
                  {m.ten}
                  <DoodleUnderline className="absolute -bottom-1 left-1/2 hidden h-2 w-9 -translate-x-1/2 text-yellow md:block" />
                </Link>
              ) : (
                <Link key={m.id} href={m.href} className={thuong}>
                  {m.ten}
                </Link>
              ),
            )}

            <div
              className="md:relative"
              onPointerEnter={(e) => e.pointerType === "mouse" && setMoTraCuu(true)}
              onPointerLeave={(e) => e.pointerType === "mouse" && setMoTraCuu(false)}
            >
              <button
                type="button"
                onClick={() => setMoTraCuu((v) => !v)}
                aria-expanded={moTraCuu}
                aria-haspopup="menu"
                aria-controls="menu-tra-cuu"
                className={`${active === "tra-cuu" ? dangXem : thuong} w-full`}
              >
                <span className="flex items-center gap-1">
                  Tra cứu
                  {active === "tra-cuu" && (
                    <DoodleUnderline className="absolute -bottom-1 left-1/2 hidden h-2 w-9 -translate-x-1/2 text-yellow md:block" />
                  )}
                  <svg
                    aria-hidden
                    viewBox="0 0 12 12"
                    className={`h-2.5 w-2.5 shrink-0 transition ${moTraCuu ? "rotate-180" : ""}`}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M2 4l4 4 4-4" />
                  </svg>
                </span>
              </button>

              {moTraCuu && (
                <div
                  id="menu-tra-cuu"
                  className="absolute inset-x-3 top-full z-50 pt-2 md:inset-x-auto md:right-0 md:w-80"
                >
                  <div className="sk-note overflow-hidden">
                    {TRA_CUU.map((m) => (
                      <Link
                        key={m.href}
                        href={m.href}
                        onClick={() => setMoTraCuu(false)}
                        className="block border-b border-line px-4 py-3 transition last:border-b-0 hover:bg-bg"
                      >
                        <span className="block text-[13px] font-bold text-ink">{m.ten}</span>
                        <span className="mt-0.5 block text-[11px] text-muted">{m.moTa}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
