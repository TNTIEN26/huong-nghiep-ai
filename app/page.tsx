import Link from "next/link";

import CozyScene from "./components/CozyScene";
import ExamCountdown from "./components/ExamCountdown";
import MascotOwl from "./components/MascotOwl";
import SiteNav from "./components/SiteNav";
import TinTuc from "./components/TinTuc";

/* Sơ đồ tư duy vẽ tay — 4 nhánh từ Cú, thay icon-tile */
function MindMap() {
  const nhanh = [
    { ten: "Khám phá bản thân", ghi: "20 câu tính cách", href: "/trac-nghiem-tinh-cach", mau: "var(--color-terracotta)", x: 160, y: 30 },
    { ten: "Khám phá nghề nghiệp", ghi: "hỏi Cú chuyện gì cũng được", href: "/huong-nghiep", mau: "var(--color-sage)", x: 160, y: 150 },
    { ten: "Tìm hiểu ngành học", ghi: "1.129 ngành", href: "/tra-cuu/nganh", mau: "var(--color-whale)", x: 600, y: 30 },
    { ten: "Tìm hiểu trường đại học", ghi: "282 trường", href: "/tra-cuu/de-an", mau: "var(--color-mustard)", x: 600, y: 150 },
  ];

  return (
    <div className="sk-grid relative h-[260px] w-full overflow-hidden rounded-[20px] border-[1.5px] border-line sm:h-[280px]">
      <svg viewBox="0 0 960 260" className="absolute inset-0 h-full w-full" aria-hidden>
        <g fill="none" stroke="var(--ink)" strokeWidth="2.2" strokeLinecap="round">
          <path d="M480 130C400 130 360 76 256 76" />
          <path d="M480 130C400 130 360 196 256 196" />
          <path d="M480 130C560 130 600 76 704 76" />
          <path d="M480 130C560 130 600 196 704 196" />
        </g>
        <g fill="var(--terracotta)">
          <circle cx="256" cy="76" r="5" />
          <circle cx="256" cy="196" r="5" />
        </g>
        <g fill="var(--whale)">
          <circle cx="704" cy="76" r="5" />
          <circle cx="704" cy="196" r="5" />
        </g>
      </svg>

      {/*中心 Cú */}
      <div className="absolute left-1/2 top-1/2 z-10 flex w-[132px] -translate-x-1/2 -translate-y-1/2 flex-col items-center">
        <MascotOwl src="/cudem.png" bay={false} className="h-20 w-20" />
        <span className="sk-hand mt-1 text-[15px] leading-none text-ink">bắt đầu từ Cú</span>
      </div>

      {nhanh.map((n) => (
        <Link
          key={n.ten}
          href={n.href}
          className="sk-pill absolute z-10 flex min-h-[56px] w-[220px] flex-col justify-center px-4 py-2 text-left"
          style={{
            left: `calc(${(n.x / 960) * 100}% - 0px)`,
            top: `calc(${(n.y / 260) * 100}% - 0px)`,
            borderColor: n.mau,
          }}
        >
          <span className="text-[13px] font-bold leading-tight text-ink">{n.ten}</span>
          <span className="sk-hand mt-0.5 text-[14px] leading-none" style={{ color: n.mau }}>
            {n.ghi}
          </span>
        </Link>
      ))}
    </div>
  );
}

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-paper text-ink">
      <SiteNav />

      <main className="flex-1">
        {/* HERO — head + một cảnh minh hoạ lớn, nằm trọn first viewport */}
        <section id="hero" className="mx-auto max-w-[1240px] px-5 pb-10 pt-10 sm:px-8 lg:pt-14">
          <div className="sk-vao flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
            <div className="min-w-0 lg:max-w-[640px]">
              <p className="sk-hand text-[16px] leading-none text-terracotta">
                Chào bạn, mình là Cú
              </p>
              <h1 className="mt-4 font-display text-[clamp(2.6rem,5vw,4.4rem)] font-semibold leading-[1.02] tracking-[-0.035em] text-ink">
                Chọn ngành{" "}
                <span className="sk-highlight">không cần đoán.</span>
              </h1>
            </div>
            <div className="flex min-w-0 flex-col gap-4 lg:w-[380px] lg:pb-2">
              <p className="text-[17px] leading-relaxed text-muted">
                1.129 ngành, 282 trường — Cú chỉ cho bạn chỗ bắt đầu từ tính cách, sở thích đến
                điểm số.
              </p>
              <Link
                id="bat-dau-trac-nghiem"
                href="/trac-nghiem-tinh-cach"
                className="sk-pill inline-flex min-h-[48px] w-fit items-center gap-2 border-terracotta px-6 py-3 text-[15px] font-bold text-white"
                style={{ background: "#9d563c", borderColor: "#9d563c" }}
              >
                Bắt đầu 20 câu
                <span aria-hidden>→</span>
              </Link>
            </div>
          </div>

          {/* stage — object nguyên cảnh, không box, không gradient */}
          <div className="mt-8 lg:mt-10">
            <CozyScene className="mx-auto block w-full max-w-[1180px]" />
          </div>
        </section>

        {/* SƠ ĐỒ TƯ DUY — 4 nhánh, một ý */}
        <section id="co-giup-gi" className="border-y border-line bg-paper-2 py-14 lg:py-16">
          <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 className="font-display text-[clamp(1.7rem,3.4vw,2.4rem)] font-semibold leading-tight text-ink">
                Cú giúp gì cho bạn?
              </h2>
              <p className="sk-hand text-[16px] leading-none text-terracotta">
                bấm vào một nhánh →
              </p>
            </div>
            <div className="mt-8">
              <MindMap />
            </div>
          </div>
        </section>

        {/* CON SỐ THẬT — type moment, không card-trong-card */}
        <section id="so-lieu" className="mx-auto max-w-[1240px] px-5 py-16 sm:px-8 lg:py-20">
          <div className="border-b border-line pb-5">
            <h2 className="font-display text-[clamp(1.7rem,3.4vw,2.4rem)] font-semibold leading-tight text-ink">
              Con số thật để bạn khỏi đoán
            </h2>
            <p className="mt-2 max-w-2xl text-[14px] leading-relaxed text-muted">
              Dữ liệu tra cứu được gom từ đề án tuyển sinh. Luôn đối chiếu website chính thức của
              trường trước khi nộp nguyện vọng.
            </p>
          </div>
          <div className="mt-8 grid grid-cols-2 gap-x-8 gap-y-8 lg:grid-cols-4">
            {[
              ["1.129", "ngành học", "#9d563c"],
              ["282", "trường đại học", "#3a7466"],
              ["298", "tổ hợp môn", "#3f6f8f"],
              ["268", "đề án tuyển sinh", "#8a6410"],
            ].map(([so, nhan, mau]) => (
              <div key={nhan}>
                <p
                  className="so-bang font-display text-[clamp(2.6rem,5vw,4rem)] font-semibold leading-none tracking-[-0.04em]"
                  style={{ color: mau }}
                >
                  {so}
                </p>
                <p className="sk-hand mt-2 text-[16px] leading-none text-muted">{nhan}</p>
              </div>
            ))}
          </div>
        </section>

        {/* TIN TUYỂN SINH */}
        <section id="tin-tuc" className="border-y border-line bg-paper-2 py-14 lg:py-16">
          <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
            <h2 className="font-display text-[clamp(1.7rem,3.4vw,2.4rem)] font-semibold leading-tight text-ink">
              Tin tuyển sinh &amp; giáo dục
            </h2>
            <p className="mt-2 max-w-2xl text-[14px] leading-relaxed text-muted">
              Cú chọn lọc vài tin đáng chú ý để bạn khỏi lùng sục khắp nơi.
            </p>
            <div className="mt-8">
              <TinTuc />
            </div>
          </div>
        </section>

        {/* LỊCH THI */}
        <section id="lich-thi" className="mx-auto max-w-[1240px] px-5 py-16 sm:px-8 lg:py-20">
          <div className="border-b border-line pb-5">
            <h2 className="font-display text-[clamp(1.7rem,3.4vw,2.4rem)] font-semibold leading-tight text-ink">
              Đếm ngược kỳ thi 2027
            </h2>
            <p className="mt-2 max-w-2xl text-[14px] leading-relaxed text-muted">
              Lịch dự kiến — Cú sẽ cập nhật khi có thông tin chính thức. Bấm vào từng môn để xem
              riêng.
            </p>
          </div>
          <div className="mt-8">
            <ExamCountdown />
          </div>
        </section>
      </main>

      <footer className="border-t border-line bg-paper">
        <div className="mx-auto max-w-[1240px] px-5 py-10 sm:px-8">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <div className="flex items-center gap-2">
                <MascotOwl src="/cudem.png" bay={false} className="h-9 w-9" />
                <p className="font-display text-[17px] font-semibold text-ink">CÚ ĐẬU.</p>
              </div>
              <p className="mt-3 max-w-xs text-[13px] leading-relaxed text-muted">
                Một cuốn sổ giúp bạn bớt bối rối khi chọn ngành. Nếu thấy chỗ nào chưa ổn, nhắn Cú
                nhé.
              </p>
            </div>
            <nav aria-label="Công cụ">
              <p className="sk-hand text-[16px] leading-none text-terracotta">Công cụ</p>
              <ul className="mt-3 space-y-2 text-[13px] font-semibold">
                <li><Link href="/trac-nghiem-tinh-cach" className="text-ink hover:text-terracotta">Trắc nghiệm tính cách</Link></li>
                <li><Link href="/huong-nghiep" className="text-ink hover:text-terracotta">Hỏi Cú hướng nghiệp</Link></li>
                <li><Link href="/tinh-diem" className="text-ink hover:text-terracotta">Tính điểm</Link></li>
                <li><Link href="/tra-cuu/nganh" className="text-ink hover:text-terracotta">Tra cứu ngành</Link></li>
              </ul>
            </nav>
            <nav aria-label="Tham khảo">
              <p className="sk-hand text-[16px] leading-none text-terracotta">Tham khảo</p>
              <ul className="mt-3 space-y-2 text-[13px] font-semibold">
                <li><Link href="/tra-cuu/de-an" className="text-ink hover:text-terracotta">Đề án tuyển sinh</Link></li>
                <li><Link href="/tra-cuu/to-hop" className="text-ink hover:text-terracotta">Tổ hợp môn</Link></li>
                <li><a href="https://moet.gov.vn/" target="_blank" rel="noreferrer" className="text-ink hover:text-terracotta">Bộ GD&amp;ĐT</a></li>
              </ul>
            </nav>
            <div>
              <p className="sk-hand text-[16px] leading-none text-terracotta">Lưu ý</p>
              <p className="mt-3 max-w-xs text-[13px] leading-relaxed text-muted">
                Kết quả chỉ mang tính tham khảo, không thay thế lời khuyên của thầy cô.
              </p>
            </div>
          </div>
          <div className="mt-8 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-4">
            <p className="sk-hand text-[15px] leading-none text-terracotta">
              Cú Đậu · sổ tay chọn ngành
            </p>
            <p className="text-[12px] text-muted">© 2027 Cú Đậu</p>
          </div>
        </div>
      </footer>
    </div>
  );
}