import { hoiVeDiem, timDiemChuan, timTheoCauHoi } from "../lib/tra-cuu";

const queries = [
  "Điểm chuẩn Sư phạm Toán",
  "Điểm chuẩn ngành Sư phạm Toán",
  "bao nhiêu điểm Sư phạm Toán",
  "điểm chuẩn Toán giáo dục",
];

for (const q of queries) {
  const hv = hoiVeDiem(q);
  console.log("Q:", q);
  console.log("  hoiVeDiem:", hv);
  if (hv) {
    const kq = timDiemChuan(q, 5);
    console.log("  nganh:", kq.nganh);
    console.log("  truong:", kq.truong);
    console.log("  dong.length:", kq.dong.length);
    console.log("  dong[0]:", kq.dong[0]?.truong, kq.dong[0]?.nganh, kq.dong[0]?.diem["2026"]);
  }
  const tc = timTheoCauHoi(q, 4);
  console.log("  timTheoCauHoi rows:", tc.length);
  console.log();
}
