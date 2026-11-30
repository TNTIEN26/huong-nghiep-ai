# Design Contract — Cú Đậu (Cute Sketchnote, không AI)

> Dòng 1 (kind): **software** — app AI định hướng nghề nghiệp, nhưng xử lý bằng illustration ấm, không dashboard lạnh.
> Dòng 2 (deal): hero **product** (một cảnh minh hoạ lớn chiếm stage) + palette **brand từ ảnh** (`#f7f0e4` / `#3a3128` / `#c97b5a`) vì 3 palette deal của trade `ai` đều lạnh/xanh, clash trực tiếp với tham chiếu giấy ấm và serif của khách; pairing **bricolage** + serif display do khách yêu cầu; moments **cursor-spotlight** (hero) + **letters-assemble** (statement).

## 1. Palette (từ 3 ảnh tham chiếu)
| Token | Giá trị | Dùng cho |
|---|---|---|
| `--paper` | `#f7f0e4` | nền trang (be ấm) |
| `--paper-2` | `#faf5ec` | nền section xen kẽ |
| `--surface` | `#fffdf7` | mặt giấy trắng ấm |
| `--ink` | `#3a3128` | chữ, nét vẽ |
| `--muted` | `#6f6558` | chữ phụ |
| `--terracotta` | `#c97b5a` | accent chính (nét cam đất) |
| `--mustard` | `#e8b84b` | pill/nhấn, ghi chú tay |
| `--sage` | `#9db08a` | lá, cây, điểm phụ |
| `--whale` | `#7b8fc7` | Cú / mảng xanh dịu |
| `--pink` | `#e9b7bd` | điểm nhấn pastel |
| `--line` | `#d9cdbb` | kẻ ngang, viền nhẹ |

## 2. Typography
- **Display**: serif ấm có subset tiếng Việt (Playfair Display / Lora) — thay vì sans kiểu AI. tracking `-0.02em`, weight 400–600.
- **Text**: Be Vietnam Pro (đọc tốt tiếng Việt).
- **Hand**: Patrick Hand — **chỉ** dùng cho annotation/ghi chú viết tay ngắn, không dùng cho nội dung.
- **Mono**: DM Mono (từ deal) — chỉ cho số/code nếu cần.

## 3. Hình ảnh & minh hoạ
- **Cú vẽ lại**: cú mèo/owl ngồi trong góc học tập — kệ sách, chậu cây, tách trà, đèn dây, thảm. Nét tay, tô màu terracotta/sage/mustard/whale. Đây là **một object duy nhất** dẫn hero, không lặp quá 3 section.
- **Sơ đồ tư duy** (ảnh 2): giấy kẻ ô + nhánh vẽ tay nối 4 bước, icon bóng đèn/lá/sách/cây. Dùng cho section "Cú giúp gì?" — **thay thế icon-tile** (impeccable phàn nàn).
- **Không caption** dưới minh hoạ (rule 1 taste skill). Credit nếu có → 1 dòng footer.

## 4. Structure — 1 section / màn hình (1440×900)
1. `#hero` — Cú + h1 + 1 hard fact + 1 nút, nằm trọn viewport. `data-enter`.
2. `#co-giup-gi` — sơ đồ tư duy 4 nhánh (statement moment).
3. `#so-lieu` — type moment: 1.129 / 282 / 298 / 268, số lớn trên giấy, **không** card-trong-card.
4. `#tin-tuc` — danh sách tin tức kiểu ghi chú.
5. `#lich-thi` — countdown dạng type.
Footer: 1 dòng.

## 5. Motion
- Hero enter 1 lần (`data-enter`); hover: card nâng 2px, nút step+press, underline vẽ, ảnh zoom 1.02–1.03.
- Không tilt, không scroll-reveal, không carousel, không timed tab.
- Reduced-motion: mọi thứ đứng yên, không nội dung bị ẩn.

## 6. Quy tắc chống "AI slop" (đồng bộ impeccable)
- ❌ icon-tile-stack → dùng sơ đồ tư duy / minh hoạ.
- ❌ card-trong-card → flatten bằng spacing + divider.
- ❌ tiny text (<12px) → tối thiểu 13px cho body.
- ❌ cream-palette warning → **waiver có lý do**: nền be là yêu cầu trực tiếp của 3 ảnh tham chiếu.
- ❌ gradient tím / glassmorphism / generic dashboard.
- ✅ equal edges, tap target ≥44px, focus ring rõ.

## 7. Chống mất work
Snapshot đã commit tại `4b5bf92`. Không chạy `git checkout`/`reset`. Mỗi lần sửa xong: `tsc` + `build` + check ngay.
