import { boDau, DANH_SACH_NGANH } from "../lib/tra-cuu";

const q = boDau("Sư phạm Toán bao nhiêu điểm");
console.log("q =", q);
const diemNganh = new Map<string, number>();
for (const n of DANH_SACH_NGANH) {
  const ten = boDau(n.ten);
  if (ten.length < 4) continue;
  if (q.includes(ten)) {
    diemNganh.set(n.ten, ten.length);
    continue;
  }
  const tu = ten.split(" ").filter((t) => t.length >= 4);
  if (tu.length < 2) continue;
  let hit = 0;
  for (const t of tu) if (q.includes(t)) hit++;
  if (hit >= 2) diemNganh.set(n.ten, hit * 3 + ten.length / 10);
}
const top = [...diemNganh.entries()].sort((a, b) => b[1] - a[1]).slice(0, 10);
console.log(top);
