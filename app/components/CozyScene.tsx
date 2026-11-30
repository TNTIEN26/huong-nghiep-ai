/* Cảnh góc học tập ấm áp — vẽ tay bằng SVG, dùng linh vật Cú có sẵn.
   Một object duy nhất dẫn hero; không caption, không box, không gradient. */

export default function CozyScene({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1200 560"
      role="img"
      aria-label="Cú ngồi đọc sách trong góc học tập ấm áp, có kệ sách, cây cảnh và tách trà"
      className={className}
    >
      <defs>
        <pattern id="cozyGrid" width="26" height="26" patternUnits="userSpaceOnUse">
          <path d="M26 0H0V26" fill="none" stroke="#3a3128" strokeOpacity="0.06" strokeWidth="1" />
        </pattern>
      </defs>

      {/* nền giấy kẻ ô nhẹ */}
      <rect width="1200" height="560" fill="#f7f0e4" />
      <rect width="1200" height="560" fill="url(#cozyGrid)" />

      {/* rèm + cửa sổ */}
      <g stroke="#3a3128" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <rect x="742" y="58" width="326" height="232" rx="8" fill="#eaf1ef" />
        <path d="M905 60v228M744 174h322" strokeWidth="2" />
        <path d="M760 252c40-52 84-64 128-24 34-54 84-58 136-8 28-36 58-42 88-14" fill="#cfe0d6" stroke="none" />
        <circle cx="994" cy="106" r="19" fill="#e8b84b" stroke="none" />
        {/* rèm */}
        <path d="M706 46c30 6 44 34 38 72-6 40-6 96 4 148-24 4-44-2-58-12 12-62 10-150 16-208Z" fill="#fffdf7" />
        <path d="M1102 46c-30 6-44 34-38 72 6 40 6 96-4 148 24 4 44-2 58-12-12-62-10-150-16-208Z" fill="#fffdf7" />
        <path d="M706 46h32M1102 46h-32" strokeWidth="3" />
      </g>

      {/* dây đèn */}
      <g>
        <path d="M638 70c120 46 300 46 470-8" fill="none" stroke="#3a3128" strokeWidth="2.2" strokeLinecap="round" />
        {[0, 1, 2, 3, 4, 5, 6].map((i) => {
          const x = 660 + i * 66;
          const y = 82 + Math.sin(i * 0.9) * 10;
          return (
            <g key={i}>
              <circle cx={x} cy={y + 14} r="7" fill="#e8b84b" stroke="#3a3128" strokeWidth="1.6" />
              <path d={`M${x} ${y + 4}v10`} stroke="#3a3128" strokeWidth="1.6" strokeLinecap="round" />
            </g>
          );
        })}
      </g>

      {/* kệ sách */}
      <g stroke="#3a3128" strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round">
        <rect x="812" y="300" width="252" height="184" rx="6" fill="#f3e7d5" />
        <path d="M812 362h252M812 424h252" strokeWidth="2" />
        <path d="M824 350v-34h20v34M848 350v-42h16v42M868 350v-30h22v30M894 350v-46h14v46M912 350v-36h24v36" fill="#c97b5a" fillOpacity="0.85" />
        <path d="M824 412v-30h18v30M846 412v-40h20v40M870 412v-34h16v34M890 412v-44h22v44M916 412v-32h18v32" fill="#9db08a" fillOpacity="0.9" />
        <path d="M826 474v-38h20v38M850 474v-46h16v46M870 474v-34h22v34M896 474v-42h18v42M918 474v-36h20v36" fill="#7b8fc7" fillOpacity="0.8" />
        {/* chậu cây trên kệ */}
        <path d="M962 362v-22c-8-8-10-24-2-34 8 6 14 6 20 0 8 10 6 26-2 34v22" fill="#9db08a" stroke="none" opacity="0.9" />
        <path d="M958 366h18l-3 18h-12Z" fill="#c97b5a" />
      </g>

      {/* cây lớn */}
      <g stroke="#3a3128" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M660 420c-8-40-4-78 6-104M672 420c10-34 26-56 44-68M652 424c-14-26-30-40-48-48" fill="none" />
        <path d="M666 330c-22-18-46-14-56 6 20 14 44 12 56-6ZM680 360c18-20 42-18 52 2-18 16-40 14-52-2ZM634 380c-20-16-42-12-50 8 18 12 40 10 50-8Z" fill="#9db08a" />
        <path d="M640 426h44l-6 56h-32Z" fill="#e8b84b" />
      </g>

      {/* thảm */}
      <ellipse cx="600" cy="500" rx="330" ry="42" fill="#f3e7d5" stroke="#3a3128" strokeWidth="2" />
      <ellipse cx="600" cy="500" rx="300" ry="32" fill="none" stroke="#c97b5a" strokeWidth="1.4" strokeDasharray="6 8" opacity="0.6" />

      {/* bàn trà nhỏ */}
      <g stroke="#3a3128" strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round">
        <ellipse cx="430" cy="452" rx="92" ry="24" fill="#f3e7d5" />
        <path d="M366 466v40M494 466v40" />
        <path d="M406 424h48l-4 28h-40Z" fill="#fffdf7" />
        <path d="M416 416c-6-8 4-12 0-20M430 414c-6-8 4-12 0-20" fill="none" strokeWidth="1.8" />
        <path d="M452 446c14-2 22-8 24-16" fill="none" strokeWidth="1.8" />
      </g>

      {/* ghế bành */}
      <g stroke="#3a3128" strokeWidth="2.6" strokeLinejoin="round" strokeLinecap="round">
        <path d="M508 470c-18-70-8-124 26-150 34-26 96-24 126 4 28 26 34 78 18 146Z" fill="#d9a98c" />
        <path d="M540 470c-10-56-2-96 24-116 26-20 72-18 94 4 20 20 24 62 12 112Z" fill="#e6c3a6" stroke="none" />
        <path d="M500 470c-30 4-46 20-48 44h238c-4-24-20-40-48-44" fill="#c97b5a" />
        <path d="M528 514v18M676 514v18" />
      </g>

      {/* Cú ngồi đọc sách — dùng asset có sẵn */}
      <image href="/cudem.png" x="536" y="322" width="176" height="176" preserveAspectRatio="xMidYMid meet" />
      {/* cuốn sách trên tay Cú */}
      <g stroke="#3a3128" strokeWidth="2.2" strokeLinejoin="round" strokeLinecap="round">
        <path d="M586 438c18-10 36-10 54 0-18 8-36 8-54 0Z" fill="#fffdf7" />
        <path d="M613 438v-8" strokeWidth="1.6" />
      </g>

      {/* mèo ngủ trên gối */}
      <g stroke="#3a3128" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <ellipse cx="770" cy="472" rx="54" ry="20" fill="#e8b84b" />
        <path d="M726 470c-4-14 4-24 16-24 10 0 16 8 14 18" fill="#e8b84b" />
        <path d="M732 448l-4-12 12 8M754 448l6-12 4 14" fill="#e8b84b" />
        <path d="M812 470c18-4 28-10 30-18" fill="none" />
        <path d="M738 466h.01M750 466h.01" strokeWidth="3" />
      </g>

      {/* lấp lánh vẽ tay */}
      <g stroke="#c97b5a" strokeWidth="2.2" strokeLinecap="round" fill="none">
        <path d="M470 150v18M461 159h18" />
        <path d="M1080 396v14M1073 403h14" />
        <path d="M612 118v12M606 124h12" />
      </g>
    </svg>
  );
}