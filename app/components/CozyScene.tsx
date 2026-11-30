/* Góc học tập của Cú — vẽ tay bằng SVG. Chuyển động nhẹ kiểu nét vẽ, không máy móc. */

export default function CozyScene({ className = "" }: { className?: string }) {
  const books = [
    { x: 828, w: 18, h: 36, c: "#c97b5a" },
    { x: 849, w: 14, h: 42, c: "#9db08a" },
    { x: 866, w: 20, h: 34, c: "#e8b84b" },
    { x: 889, w: 16, h: 40, c: "#7b8fc7" },
    { x: 908, w: 22, h: 38, c: "#e9b7bd" },
    { x: 933, w: 15, h: 33, c: "#c97b5a" },
  ];
  const books2 = [
    { x: 828, w: 19, h: 34, c: "#7b8fc7" },
    { x: 850, w: 15, h: 40, c: "#e8b84b" },
    { x: 868, w: 21, h: 37, c: "#9db08a" },
    { x: 892, w: 16, h: 32, c: "#c97b5a" },
    { x: 911, w: 20, h: 39, c: "#e9b7bd" },
  ];

  return (
    <svg
      viewBox="0 0 1200 560"
      role="img"
      aria-label="Cú ngồi đọc sách trong góc học tập ấm áp, có kệ sách, cây cảnh, tách trà và chú mèo ngủ"
      className={className}
    >
      <defs>
        <pattern id="cozyGrid" width="26" height="26" patternUnits="userSpaceOnUse">
          <path d="M26 0H0V26" fill="none" stroke="#3a3128" strokeOpacity="0.055" strokeWidth="1" />
        </pattern>
      </defs>

      <rect width="1200" height="560" fill="#f7f0e4" />
      <rect width="1200" height="560" fill="url(#cozyGrid)" />

      {/* cửa sổ tròn trịa, có mây và nắng */}
      <g stroke="#3a3128" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <rect x="752" y="54" width="316" height="226" rx="18" fill="#e9f1ef" />
        <path d="M910 56v222M754 168h312" strokeWidth="1.8" />
        <circle cx="1000" cy="104" r="20" fill="#e8b84b" stroke="none" className="cozy-glow" />
        <path d="M772 244c28-38 60-46 88-20 26-40 64-44 98-10 22-28 48-32 74-10 18-16 38-16 52-2v58H772Z" fill="#cfe0d6" stroke="none" />
        <path className="cozy-glow" d="M800 106c0-10 8-18 18-18 4-14 26-14 30 0 12 0 18 8 18 18 0 8-8 12-18 12h-30c-10 0-18-4-18-12Z" fill="#fffdf7" stroke="none" opacity="0.9" />
        {/* rèm buộc */}
        <path d="M716 44c28 8 42 34 36 70-6 38-4 92 6 146-22 6-42 0-54-12 10-60 6-146 12-204Z" fill="#fffdf7" />
        <path d="M1104 44c-28 8-42 34-36 70 6 38 4 92-6 146 22 6 42 0 54-12-10-60-6-146-12-204Z" fill="#fffdf7" />
        <path d="M716 44h30M1104 44h-30" strokeWidth="3" />
      </g>

      {/* dây đèn nhấp nháy nhẹ */}
      <g>
        <path d="M636 64c124 48 306 48 478-8" fill="none" stroke="#3a3128" strokeWidth="2.2" strokeLinecap="round" />
        {[0, 1, 2, 3, 4, 5, 6].map((i) => {
          const x = 660 + i * 66;
          const y = 78 + Math.sin(i * 0.9) * 10;
          return (
            <g key={i} className="cozy-glow" style={{ animationDelay: `${i * 0.3}s` }}>
              <circle cx={x} cy={y + 14} r="8" fill="#e8b84b" stroke="#3a3128" strokeWidth="1.6" />
              <path d={`M${x} ${y + 4}v10`} stroke="#3a3128" strokeWidth="1.6" strokeLinecap="round" />
            </g>
          );
        })}
      </g>

      {/* kệ sách đầy màu */}
      <g stroke="#3a3128" strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round">
        <rect x="816" y="300" width="254" height="186" rx="8" fill="#f3e7d5" />
        <path d="M816 362h254M816 424h254" strokeWidth="1.8" />
        {books.map((b, i) => (
          <rect key={`b1-${i}`} x={b.x} y={366 - b.h} width={b.w} height={b.h} rx="3" fill={b.c} fillOpacity="0.9" />
        ))}
        {books2.map((b, i) => (
          <rect key={`b2-${i}`} x={b.x} y={428 - b.h} width={b.w} height={b.h} rx="3" fill={b.c} fillOpacity="0.9" />
        ))}
        {[0, 1, 2, 3, 4].map((i) => (
          <rect key={`b3-${i}`} x={828 + i * 24} y={490 - (30 + (i % 3) * 6)} width="18" height={30 + (i % 3) * 6} rx="3" fill={["#c97b5a", "#9db08a", "#7b8fc7", "#e8b84b", "#e9b7bd"][i]} fillOpacity="0.85" />
        ))}
        {/* khung tranh trên kệ */}
        <rect x="968" y="308" width="52" height="44" rx="4" fill="#fffdf7" />
        <path d="M994 318l4 10 11 1-8 8 2 11-9-5-9 5 2-11-8-8 11-1Z" fill="#e8b84b" stroke="none" />
        {/* chậu cây nhỏ */}
        <path d="M962 362v-14c-8-8-10-22-2-32 8 6 14 6 20 0 8 10 6 24-2 32v14" fill="#9db08a" stroke="none" opacity="0.95" />
        <path d="M958 366h20l-4 18h-12Z" fill="#c97b5a" />
      </g>

      {/* cây lớn đung đưa */}
      <g stroke="#3a3128" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M660 420c-8-40-4-78 6-104M672 420c10-34 26-56 44-68M652 424c-14-26-30-40-48-48" fill="none" />
        <g className="cozy-sway">
          <path d="M666 330c-22-18-46-14-56 6 20 14 44 12 56-6ZM680 360c18-20 42-18 52 2-18 16-40 14-52-2ZM634 380c-20-16-42-12-50 8 18 12 40 10 50-8Z" fill="#9db08a" />
        </g>
        <path d="M640 426h44l-6 56h-32Z" fill="#e8b84b" />
      </g>

      {/* thảm + chồng sách trên sàn */}
      <ellipse cx="596" cy="500" rx="336" ry="44" fill="#f3e7d5" stroke="#3a3128" strokeWidth="2" />
      <ellipse cx="596" cy="500" rx="304" ry="32" fill="none" stroke="#c97b5a" strokeWidth="1.4" strokeDasharray="6 8" opacity="0.6" />
      <g stroke="#3a3128" strokeWidth="2" strokeLinejoin="round">
        <rect x="338" y="476" width="74" height="12" rx="3" fill="#7b8fc7" />
        <rect x="344" y="464" width="68" height="12" rx="3" fill="#9db08a" />
        <rect x="350" y="452" width="60" height="12" rx="3" fill="#e9b7bd" />
      </g>

      {/* bàn trà + tách nóng */}
      <g stroke="#3a3128" strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round">
        <ellipse cx="432" cy="452" rx="92" ry="24" fill="#f3e7d5" />
        <path d="M368 466v40M496 466v40" />
        <path d="M408 426h48l-4 26h-40Z" fill="#fffdf7" />
        <path d="M456 432c14-2 20-8 22-16" fill="none" strokeWidth="1.8" />
        <g className="cozy-steam" style={{ animationDelay: "0.2s" }}>
          <path d="M418 418c-6-8 4-12 0-20" fill="none" strokeWidth="1.8" />
        </g>
        <g className="cozy-steam" style={{ animationDelay: "1.1s" }}>
          <path d="M434 416c-6-8 4-12 0-20" fill="none" strokeWidth="1.8" />
        </g>
      </g>

      {/* ghế bành mềm */}
      <g stroke="#3a3128" strokeWidth="2.6" strokeLinejoin="round" strokeLinecap="round">
        <path d="M508 470c-18-70-8-124 26-150 34-26 96-24 126 4 28 26 34 78 18 146Z" fill="#d9a98c" />
        <path d="M540 470c-10-56-2-96 24-116 26-20 72-18 94 4 20 20 24 62 12 112Z" fill="#e6c3a6" stroke="none" />
        <path d="M500 470c-30 4-46 20-48 44h238c-4-24-20-40-48-44" fill="#c97b5a" />
        <path d="M528 514v18M676 514v18" />
      </g>

      {/* Cú — ngồi đọc sách, nhấp nháy nhẹ */}
      <g className="cozy-bob">
        <ellipse cx="624" cy="402" rx="92" ry="92" fill="#e8b84b" opacity="0.22" stroke="none" />
        <image href="/cudem.png" x="534" y="318" width="180" height="180" preserveAspectRatio="xMidYMid meet" />
        <path d="M588 436c18-10 36-10 54 0-18 8-36 8-54 0Z" fill="#fffdf7" stroke="#3a3128" strokeWidth="2.2" strokeLinejoin="round" />
        <path d="M615 436v-8" stroke="#3a3128" strokeWidth="1.6" />
        {/* tim nhỏ bay lên */}
        <g className="cozy-twinkle" style={{ animationDelay: "0.5s" }}>
          <path d="M714 322c0-6 8-8 10-2 3-6 10-4 10 2 0 6-10 12-10 12s-10-6-10-12Z" fill="#e9b7bd" stroke="#3a3128" strokeWidth="1.4" />
        </g>
      </g>

      {/* mèo ngủ, đuôi đung đưa */}
      <g stroke="#3a3128" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <ellipse cx="774" cy="472" rx="56" ry="20" fill="#e8b84b" />
        <path d="M730 470c-4-14 4-24 16-24 10 0 16 8 14 18" fill="#e8b84b" />
        <path d="M736 448l-4-12 12 8M758 448l6-12 4 14" fill="#e8b84b" />
        <g className="cozy-tail">
          <path d="M816 470c18-4 28-10 30-18" fill="none" />
        </g>
        <path d="M742 466h.01M754 466h.01" strokeWidth="3" />
        <path d="M744 476c4 3 8 3 12 0" fill="none" strokeWidth="1.4" />
      </g>

      {/* lấp lánh vẽ tay */}
      <g stroke="#c97b5a" strokeWidth="2.2" strokeLinecap="round" fill="none">
        <g className="cozy-twinkle"><path d="M470 150v18M461 159h18" /></g>
        <g className="cozy-twinkle" style={{ animationDelay: "1.2s" }}><path d="M1080 396v14M1073 403h14" /></g>
        <g className="cozy-twinkle" style={{ animationDelay: "0.7s" }}><path d="M612 118v12M606 124h12" /></g>
        <g className="cozy-twinkle" style={{ animationDelay: "1.8s" }}><path d="M352 300v12M346 306h12" /></g>
      </g>
    </svg>
  );
}