import diemChuanData from "@/data/tra-cuu/diem-chuan.json";
import deAnData from "@/data/tra-cuu/de-an.json";
import indexNganhData from "@/data/tra-cuu/index-nganh.json";
import toHopData from "@/data/tra-cuu/to-hop.json";
import toHopMonData from "@/data/tra-cuu/to-hop-mon.json";
import truongData from "@/data/tra-cuu/truong.json";

export type MucDiem = {
  truong: string;
  truong_id: number | null;
  nganh: string;
  nganh_id: number | null;
  to_hop: string[];
  diem: { [nam: string]: number | null };
};

export type MucNganhIndex = {
  ten: string;
  id: number | null;
  so_truong: number;
  so_to_hop: number;
  diem_min: number | null;
  diem_max: number | null;
  nam?: number | null;
};

export type MucTruong = {
  ten: string;
  id: number | null;
  thanh_pho: string | null;
  so_nganh: number;
  so_to_hop: number;
  diem_min: number | null;
  diem_max: number | null;
  nam?: number | null;
  de_an: { slug: string; link: string; so_nganh: number | null; phuong_thuc: number } | null;
};

export type MucToHop = {
  ma: string;
  so_truong: number;
  so_nganh: number;
  diem_min: number | null;
  diem_max: number | null;
  nam?: number | null;
};

/** Năm của mức điểm đang dùng để so sánh (2026 nếu có, ngược lại năm gần nhất). */
export function namCuaDiem(m: MucDiem): number | null {
  for (const y of ["2026", "2025", "2024", "2023"]) {
    if (m.diem[y] != null) return Number(y);
  }
  return null;
}

export type MucDeAn = {
  ten: string;
  truong_id: number | null;
  thanh_pho: string | null;
  so_nganh: number | null;
  slug: string;
  link: string;
  noi_dung: string;
};

const MUC = diemChuanData as MucDiem[];
const DE_AN = deAnData as MucDeAn[];

export const DANH_SACH_NGANH = indexNganhData as MucNganhIndex[];
export const DANH_SACH_TRUONG = truongData as MucTruong[];
export const DANH_SACH_TO_HOP = toHopData as MucToHop[];

export type MucToHopMon = {
  ma: string;
  mon: string[];
  tom_tat?: string;
  link?: string;
};

/** Bảng mã tổ hợp → danh sách môn thi (bỏ các mã chưa có dữ liệu môn). */
export const DANH_SACH_TO_HOP_MON = (toHopMonData as MucToHopMon[]).filter(
  (t) => Array.isArray(t.mon) && t.mon.length > 0,
);

/** Tên môn viết tắt học sinh hay dùng → tên môn chuẩn trong dữ liệu. */
const TEN_MON_VIET_TAT: { [vietTat: string]: string } = {
  toan: "toan",
  ly: "vat li",
  li: "vat li",
  "vat ly": "vat li",
  hoa: "hoa hoc",
  sinh: "sinh hoc",
  tin: "tin hoc",
  van: "ngu van",
  su: "lich su",
  dia: "dia li",
  "dia ly": "dia li",
  anh: "tieng anh",
  gdcd: "giao duc cong dan",
  gdktpl: "giao duc kinh te va phap luat",
  "cong nghe": "cong nghe",
  "am nhac": "am nhac",
  "my thuat": "my thuat",
  "the duc": "the duc",
  "giao duc quoc phong": "giao duc quoc phong",
};

function coCum(q: string, cum: string): boolean {
  const re = new RegExp(`(^| )${cum.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}( |$)`);
  return re.test(q);
}

/**
 * Tìm các tổ hợp liên quan tới câu hỏi của học sinh:
 * - Nếu câu có mã tổ hợp (A02, X06, D01…) thì trả đúng các mã đó.
 * - Nếu câu liệt kê từ 2 môn trở lên thì trả các tổ hợp chứa đủ các môn đó.
 */
export function timToHopTheoMon(cauHoi: string, gioiHan = 8): MucToHopMon[] {
  const q = boDau(cauHoi);
  if (!q) return [];

  const maTrongCau = new Set(
    (q.match(/(^| )[a-z]{1,3}[0-9]{1,2}( |$)/g) ?? []).map((s) =>
      s.trim().toUpperCase(),
    ),
  );
  if (maTrongCau.size > 0) {
    const theoMa = DANH_SACH_TO_HOP_MON.filter((t) => maTrongCau.has(t.ma));
    if (theoMa.length > 0) return theoMa.slice(0, gioiHan);
  }

  const monTrongCau = new Set<string>();
  const hoiVeToHop = /(^| )(khoi|to hop|mon|thi|ma)( |$)/.test(q);
  if (hoiVeToHop) {
    for (const [vietTat, chuan] of Object.entries(TEN_MON_VIET_TAT)) {
      if (coCum(q, vietTat)) monTrongCau.add(chuan);
    }
  }
  if (monTrongCau.size < 2) return [];

  const khop = DANH_SACH_TO_HOP_MON.filter((t) => {
    const tap = new Set(t.mon.map((m) => boDau(m)));
    return [...monTrongCau].every((m) => tap.has(m));
  });
  return khop.slice(0, gioiHan);
}

export function boDau(s: string): string {
  return String(s || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/[^a-z0-9 ]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/** Từ chung khi so khớp tên ngành — bỏ qua để tránh khớp nhầm. */
const TU_DUNG_NGANH = new Set([
  "nganh", "truong", "dai", "hoc", "cao", "dang", "chuyen", "trinh", "dao", "tao",
  "tuyen", "sinh", "nam", "cac", "truoc", "cong", "nghe", "khoa", "cua", "va",
  "cho", "tai", "theo", "trong", "ngoai", "quoc", "te", "chat", "luong", "diem",
  "chuan", "thi", "xet",
]);

/** Từ chung khi so khớp tên trường — bỏ qua để tránh khớp nhầm. */
const TU_DUNG_TRUONG = new Set([
  "truong", "dai", "hoc", "cao", "dang", "vien", "dh", "cs", "co", "so", "chi", "nhanh",
]);

function diemKhopTen(
  q: string,
  qTu: Set<string>,
  ten: string,
  tuDung: Set<string>,
  minLen = 3,
): number {
  const norm = boDau(ten);
  if (!norm) return 0;
  if (q.includes(norm)) return 100 + Math.min(norm.length, 60);

  const tu = [...new Set(norm.split(" "))].filter(
    (t) => t.length >= minLen && !tuDung.has(t),
  );
  if (tu.length < 2) return 0;
  const hit = tu.filter((t) => qTu.has(t)).length;
  const tiLe = hit / tu.length;
  if (hit < 2 || tiLe < 0.75) return 0;
  return 10 + tiLe * 5 - Math.min(norm.length, 80) / 100;
}

/** Xếp hạng các ngành trong dữ liệu khớp với câu hỏi (ưu tiên khớp nguyên cụm). */
function xepHangNganh(q: string, gioiHan = 3): string[] {
  const qTu = new Set(q.split(" ").filter(Boolean));
  const ds = DANH_SACH_NGANH.map((n) => ({
    ten: n.ten,
    diem: diemKhopTen(q, qTu, n.ten, TU_DUNG_NGANH),
  }))
    .filter((x) => x.diem > 0)
    .sort((a, b) => b.diem - a.diem || a.ten.length - b.ten.length);

  const ra: string[] = [];
  for (const x of ds) {
    const nx = boDau(x.ten);
    if (
      ra.some((y) => {
        const ny = boDau(y);
        return ny.includes(nx) || nx.includes(ny);
      })
    ) {
      continue;
    }
    ra.push(x.ten);
    if (ra.length >= gioiHan) break;
  }
  return ra;
}

/** Tìm tên trường đại học được nhắc trong câu (khớp cụm hoặc đủ từ đặc trưng). */
function timTruongTrongCau(q: string): string | null {
  const qTu = new Set(q.split(" ").filter(Boolean));
  let best: { ten: string; diem: number } | null = null;
  for (const t of DANH_SACH_TRUONG) {
    const diem = diemKhopTen(q, qTu, t.ten, TU_DUNG_TRUONG, 2);
    if (diem <= 0) continue;
    if (!best || diem > best.diem || (diem === best.diem && t.ten.length < best.ten.length)) {
      best = { ten: t.ten, diem };
    }
  }
  return best?.ten ?? null;
}

export type KetQuaDiemChuan = {
  nganh: string | null;
  truong: string | null;
  dong: MucDiem[];
};

/** Câu hỏi có đang hỏi về điểm chuẩn / điểm đầu vào không? */
export function hoiVeDiem(cauHoi: string): boolean {
  const q = boDau(cauHoi);
  if (!q) return false;
  const manh =
    /(^| )(diem chuan|diem dau vao|diem xet tuyen|diem trung tuyen|diem thi|diem thpt|diem hoc ba|lay bao nhieu|bao nhieu diem|may diem|diem bao nhieu)( |$)/;
  if (manh.test(q)) return true;
  return /(^| )diem( |$)/.test(q) && /(^| )(nganh|truong|khoi)( |$)/.test(q);
}

/**
 * Tìm dữ liệu điểm chuẩn theo ngành/trường được nhắc trong câu hỏi.
 * Dùng cho chat: câu hỏi nối tiếp ("bao nhiêu điểm") nên truyền cả đoạn hội thoại gần.
 */
export function timDiemChuan(cauHoi: string, gioiHan = 10): KetQuaDiemChuan {
  const q = boDau(cauHoi);
  const nganh = q.length >= 5 ? (xepHangNganh(q, 1)[0] ?? null) : null;
  const truong = q.length >= 5 ? timTruongTrongCau(q) : null;

  let dong: MucDiem[] = [];
  if (nganh) {
    dong = locMuc({ nganh, truong: truong ?? undefined, limit: gioiHan });
    if (dong.length === 0 && truong) dong = locMuc({ nganh, limit: gioiHan });
  } else if (truong) {
    dong = locMuc({ truong, limit: gioiHan });
  }
  return { nganh, truong, dong };
}

export type LocMucParams = {
  nganh?: string;
  nganh_id?: number;
  truong?: string;
  truong_id?: number;
  tohop?: string;
  min?: number;
  max?: number;
  q?: string;
  limit?: number;
};

export function locMuc(p: LocMucParams): MucDiem[] {
  const k = p.nganh ? boDau(p.nganh) : "";
  const kq: MucDiem[] = [];

  for (const m of MUC) {
    if (p.nganh_id != null && m.nganh_id !== p.nganh_id) continue;
    if (k) {
      const n = boDau(m.nganh);
      if (!(n === k || n.includes(k) || k.includes(n))) continue;
    }
    if (p.truong_id != null && m.truong_id !== p.truong_id) continue;
    if (p.truong && !boDau(m.truong).includes(boDau(p.truong))) continue;
    if (p.tohop && !m.to_hop.includes(p.tohop.toUpperCase())) continue;
    const d = m.diem["2026"] ?? m.diem["2025"];
    if (p.min != null && (d == null || d < p.min)) continue;
    if (p.max != null && (d == null || d > p.max)) continue;
    if (p.q) {
      const noi = boDau(`${m.nganh} ${m.truong} ${m.to_hop.join(" ")}`);
      if (!noi.includes(boDau(p.q))) continue;
    }
    kq.push(m);
  }

  kq.sort((a, b) => {
    const da = a.diem["2026"] ?? a.diem["2025"] ?? -1;
    const db = b.diem["2026"] ?? b.diem["2025"] ?? -1;
    if (db !== da) return db - da;
    return a.truong.localeCompare(b.truong, "vi");
  });

  return kq.slice(0, p.limit ?? 60);
}

export function mucTheoNganh(tenNganh: string, gioiHan = 8): MucDiem[] {
  const k = boDau(tenNganh);
  if (k.length < 4) return [];
  const kq = MUC.filter((m) => {
    const n = boDau(m.nganh);
    return n === k || n.includes(k) || (n.length >= 4 && k.includes(n));
  });
  kq.sort((a, b) => {
    const da = a.diem["2026"] ?? a.diem["2025"] ?? -1;
    const db = b.diem["2026"] ?? b.diem["2025"] ?? -1;
    if (db !== da) return db - da;
    return a.truong.localeCompare(b.truong, "vi");
  });
  const daCo = new Set<string>();
  const ra: MucDiem[] = [];
  for (const m of kq) {
    const khoa = boDau(m.truong);
    if (daCo.has(khoa)) continue;
    daCo.add(khoa);
    ra.push(m);
    if (ra.length >= gioiHan) break;
  }
  return ra;
}

export function deAnTheoSlug(slug: string): MucDeAn | null {
  return DE_AN.find((d) => d.slug === slug) ?? null;
}

export type DongTuVan = {
  nganh: string;
  truong: string;
  to_hop: string[];
  diem2026: number | null;
  diem2025: number | null;
  diem2024: number | null;
};

export function timTheoCauHoi(cauHoi: string, gioiHan = 6): DongTuVan[] {
  const q = boDau(cauHoi);
  if (q.length < 5) return [];

  const ten = xepHangNganh(q, 3);
  if (ten.length === 0) return [];
  return duLieuChoTuVan(ten, Math.max(2, Math.floor(gioiHan / ten.length)));
}

export function duLieuChoTuVan(tenNganh: string[], moiNganh = 4): DongTuVan[] {  const ra: DongTuVan[] = [];
  const daCo = new Set<string>();
  for (const ten of tenNganh) {
    for (const m of mucTheoNganh(ten, moiNganh)) {
      const khoa = `${boDau(m.nganh)}|${boDau(m.truong)}`;
      if (daCo.has(khoa)) continue;
      daCo.add(khoa);
      ra.push({
        nganh: m.nganh,
        truong: m.truong,
        to_hop: m.to_hop.slice(0, 8),
        diem2026: m.diem["2026"] ?? null,
        diem2025: m.diem["2025"] ?? null,
        diem2024: m.diem["2024"] ?? null,
      });
    }
  }
  return ra;
}
