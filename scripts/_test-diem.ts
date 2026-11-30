import { hoiVeDiem, timDiemChuan, timTheoCauHoi } from "../lib/tra-cuu";

const samples = [
  "Sư phạm Toán bao nhiêu điểm",
  "điểm chuẩn sư phạm toán",
  "Điểm chuẩn ngành Sư phạm Toán ở Đại học Sư phạm TPHCM",
  "điểm chuẩn ngành công nghệ thông tin",
  "bao nhiêu điểm",
  "mình thích toán lý tin",
  "điểm mạnh của mình là toán",
  "Điểm chuẩn ngành này ở các trường Sư phạm trong điểm thường khá cao, tùy thuộc vào chất lượng đầu vào của từng năm. Bạn có đang nhầm đến trường đại học Sư phạm nào có thể không? Sư phạm Toán bao nhiêu điểm",
];

for (const s of samples) {
  const kq = timDiemChuan(s, 3);
  console.log("\nQ:", s);
  console.log("  hoiVeDiem:", hoiVeDiem(s), "| nganh:", kq.nganh, "| truong:", kq.truong);
  console.log("  dong:", kq.dong.slice(0, 3).map((m) => `${m.truong} - ${m.nganh} - ${m.diem["2026"] ?? m.diem["2025"]}`));
  const tc = timTheoCauHoi(s, 4);
  console.log("  timTheoCauHoi:", tc.slice(0, 3).map((r) => `${r.truong} - ${r.nganh} - ${r.diem2026 ?? r.diem2025}`));
}
