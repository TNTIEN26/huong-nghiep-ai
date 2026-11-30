// Bộ doodle vẽ tay dùng chung: cùng độ dày nét, đầu nét tròn, palette hệ thống.
// Mọi hình đều trang trí có mục đích và luôn aria-hidden.

type DoodleProps = { className?: string };

const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2.2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export function DoodleArrow({ className = "h-10 w-16" }: DoodleProps) {
  return (
    <svg aria-hidden viewBox="0 0 96 48" className={className} {...stroke}>
      <path d="M4 32c16-18 36-20 54-12 12 5 20 4 32-6" />
      <path d="M78 8l12 6-9 10" />
    </svg>
  );
}

export function DoodleDownArrow({ className = "h-12 w-8" }: DoodleProps) {
  return (
    <svg aria-hidden viewBox="0 0 32 56" className={className} {...stroke}>
      <path d="M16 4c-3 14 4 26 0 44" />
      <path d="M7 40l9 10 9-10" />
    </svg>
  );
}

export function DoodleUnderline({ className = "h-3 w-28" }: DoodleProps) {
  return (
    <svg aria-hidden viewBox="0 0 140 16" className={className} {...stroke}>
      <path d="M3 10c26-5 58-6 84-3 18 2 34 1 50-3" />
    </svg>
  );
}

export function DoodleCircle({ className = "h-16 w-24" }: DoodleProps) {
  return (
    <svg aria-hidden viewBox="0 0 120 64" className={className} {...stroke}>
      <path d="M60 6c28-2 53 10 55 27 2 15-24 26-55 25C29 57 5 46 5 31 5 16 31 8 60 6Z" />
      <path d="M61 6c-1-1-2-2-4-2" opacity="0.55" />
    </svg>
  );
}

export function DoodleStar({ className = "h-8 w-8" }: DoodleProps) {
  return (
    <svg aria-hidden viewBox="0 0 32 32" className={className} {...stroke}>
      <path d="M16 3l3.4 7.6 8.1.8-6.1 5.4 1.9 8-7.3-4.2-7.3 4.2 1.9-8L4.5 11.4l8.1-.8L16 3Z" />
    </svg>
  );
}

export function DoodleSparkle({ className = "h-6 w-6" }: DoodleProps) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className={className} {...stroke}>
      <path d="M12 2v6M12 16v6M2 12h6M16 12h6M5.5 5.5l4 4M14.5 14.5l4 4M18.5 5.5l-4 4M9.5 14.5l-4 4" />
    </svg>
  );
}

export function DoodleSpeech({ className = "h-14 w-20" }: DoodleProps) {
  return (
    <svg aria-hidden viewBox="0 0 96 64" className={className} {...stroke}>
      <path d="M10 8c22-4 54-3 72 4 8 3 9 12 3 18-6 7-22 12-40 12-9 0-17-1-24-3L8 53l3-13C5 34 4 20 10 8Z" />
      <path d="M28 25h32M28 34h22" opacity="0.6" />
    </svg>
  );
}

export function DoodleCompass({ className = "h-12 w-12" }: DoodleProps) {
  return (
    <svg aria-hidden viewBox="0 0 48 48" className={className} {...stroke}>
      <circle cx="24" cy="24" r="18" />
      <path d="M30 18l-4 10-9 4 4-10 9-4Z" fill="var(--yellow)" />
      <path d="M24 3v5M24 40v5M3 24h5M40 24h5" />
    </svg>
  );
}

export function DoodlePalette({ className = "h-12 w-12" }: DoodleProps) {
  return (
    <svg aria-hidden viewBox="0 0 48 48" className={className} {...stroke}>
      <path d="M24 5c11 0 19 7 19 16 0 6-5 8-10 8h-3c-3 0-5 2-5 5 0 2-2 4-5 4C13 38 5 30 5 21 5 12 13 5 24 5Z" />
      <circle cx="16" cy="18" r="2.2" fill="var(--coral)" stroke="none" />
      <circle cx="25" cy="14" r="2.2" fill="var(--yellow)" stroke="none" />
      <circle cx="33" cy="19" r="2.2" fill="var(--blue)" stroke="none" />
    </svg>
  );
}

export function DoodleCalculator({ className = "h-12 w-12" }: DoodleProps) {
  return (
    <svg aria-hidden viewBox="0 0 48 48" className={className} {...stroke}>
      <rect x="9" y="4" width="30" height="40" rx="4" />
      <path d="M15 14h18v7H15z" fill="var(--green)" stroke="none" opacity="0.7" />
      <path d="M16 29h.01M24 29h.01M32 29h.01M16 36h.01M24 36h.01M32 36h.01" strokeWidth="3" />
    </svg>
  );
}

export function DoodleSearch({ className = "h-12 w-12" }: DoodleProps) {
  return (
    <svg aria-hidden viewBox="0 0 48 48" className={className} {...stroke}>
      <circle cx="21" cy="21" r="14" />
      <path d="M31 31l11 11" />
      <path d="M16 21h10M21 16v10" opacity="0.55" />
    </svg>
  );
}

export function DoodleBook({ className = "h-12 w-12" }: DoodleProps) {
  return (
    <svg aria-hidden viewBox="0 0 48 48" className={className} {...stroke}>
      <path d="M24 12c-6-4-13-5-19-3v28c6-2 13-1 19 3 6-4 13-5 19-3V9c-6-2-13-1-19 3Z" />
      <path d="M24 12v28" />
      <path d="M10 17c4-1 7 0 10 2M28 19c3-2 6-3 10-2" opacity="0.6" />
    </svg>
  );
}

export function DoodleBulb({ className = "h-12 w-12" }: DoodleProps) {
  return (
    <svg aria-hidden viewBox="0 0 48 48" className={className} {...stroke}>
      <path d="M17 29c-5-3-8-8-8-13C9 10 15 4 24 4s15 6 15 12c0 5-3 10-8 13v5H17v-5Z" fill="var(--yellow)" stroke="none" opacity="0.55" />
      <path d="M17 29c-5-3-8-8-8-13C9 10 15 4 24 4s15 6 15 12c0 5-3 10-8 13v5H17v-5Z" />
      <path d="M18 38h12M19 42h10" />
    </svg>
  );
}
