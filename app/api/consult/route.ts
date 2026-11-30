import { NextResponse } from "next/server";

import type { FormData, ApiResult } from "@/lib/types";
import type { ThongKeLoc } from "@/lib/ai";
import { getCareerAdvice, moTaModel } from "@/lib/ai";
import { ghiLogConsult, kiemTraGrounding } from "@/lib/eval-log";
import { kiemTraGioiHan } from "@/lib/rate-limit";
import { PROMPT_VERSION } from "@/lib/prompt";

export const runtime = "nodejs";

const validClasses = [
  "Lớp 6",
  "Lớp 7",
  "Lớp 8",
  "Lớp 9",
  "Lớp 10",
  "Lớp 11",
  "Lớp 12",
];

const encoder = new TextEncoder();

// Thông báo chờ phản hồi từ AI
const STATUS_MESSAGE = "Cú Đậu đang phân tích và chuẩn bị lộ trình cho bạn nhé…";

function isValidForm(body: unknown): body is FormData {
  if (typeof body !== "object" || body === null) return false;
  const obj = body as Record<string, unknown>;
  return (
    typeof obj.lop === "string" &&
    validClasses.includes(obj.lop) &&
    Array.isArray(obj.mon_manh) &&
    Array.isArray(obj.mon_yeu) &&
    Array.isArray(obj.so_thich) &&
    typeof obj.tinh_cach === "string"
  );
}

/** Gộp kết quả kiểm tra grounding với thống kê lọc chống bịa (nếu có). */
function gopGrounding(result: ApiResult, loc?: ThongKeLoc) {
  const grounding = kiemTraGrounding(result);
  return loc ? { ...grounding, ...loc } : grounding;
}

function sseResponse(readStream: ReadableStream<Uint8Array>): Response {
  return new Response(readStream, {
    headers: {
      "Content-Type": "text/event-stream; charset=utf-8",
      "Cache-Control": "no-cache, no-transform",
      Connection: "keep-alive",
      "X-Accel-Buffering": "no",
    },
  });
}

export async function POST(request: Request) {
  const biChan = kiemTraGioiHan(request, "consult");
  if (biChan) {
    return NextResponse.json({ error: biChan }, { status: 429 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Dữ liệu gửi lên không hợp lệ." }, { status: 400 });
  }

  if (!isValidForm(body)) {
    return NextResponse.json(
      { error: "Vui lòng điền đầy đủ thông tin trước khi gửi." },
      { status: 400 },
    );
  }

  const form = body as FormData;
  const stream = (body as { stream?: unknown }).stream === true;
  // Mã phiên ẩn danh do trình duyệt tự sinh — chỉ để nối log với phiếu
  // đánh giá, không phải tên/def định danh HS (xem lib/eval-log.ts).
  const phien_ma = (body as { phien_ma?: unknown }).phien_ma;
  // Chế độ đo lường (grounded/baseline) chỉ bật khi server cho phép rõ ràng;
  // mọi giá trị khác đều bị bỏ qua để không ảnh hưởng luồng production.
  const cheDoRaw = (body as { che_do?: unknown }).che_do;
  const cheDo =
    process.env.CHO_PHEP_DO_LUONG === "1" && (cheDoRaw === "grounded" || cheDoRaw === "baseline")
      ? cheDoRaw
      : undefined;
  const batDau = Date.now();
  const mo = moTaModel();

  // ---------- STREAMING (SSE): live status + final result ----------
  if (stream) {
    const readStream = new ReadableStream<Uint8Array>({
      async start(controller) {
        let closed = false;
        const send = (payload: unknown) => {
          if (closed) return;
          try {
            controller.enqueue(encoder.encode(`data: ${JSON.stringify(payload)}\n\n`));
          } catch {
            closed = true;
          }
        };

        // Run the AI consult in the background; meanwhile emit heartbeats.
        let finalResult: ApiResult | null = null;
        let finalError: unknown = null;
        let thongKeLoc: ThongKeLoc | undefined;
        const settled = new Promise<void>((resolve) => {
          void (async () => {
            try {
              finalResult = await getCareerAdvice(form, {
                cheDo,
                onLoc: (t) => {
                  thongKeLoc = t;
                },
              });
            } catch (err) {
              finalError = err;
            } finally {
              resolve();
            }
          })();
        });

        const pipe = (ms: number) =>
          new Promise<void>((resolve) => setTimeout(resolve, ms));

        while (true) {
          const finished = await Promise.race([
            settled.then(() => true),
            pipe(3000).then(() => false),
          ]);
          if (finished) break;
          send({ s: STATUS_MESSAGE });
        }

        if (finalError !== null) {
          const loi =
            finalError instanceof Error ? finalError.message : "Đã có lỗi xảy ra, vui lòng thử lại.";
          await ghiLogConsult({
            phien_ma: String(phien_ma ?? ""),
            lop: form.lop,
            kenh: "stream",
            thanh_cong: false,
            ms: Date.now() - batDau,
            che_do: cheDo,
            prompt_version: PROMPT_VERSION,
            model: mo,
            loi,
          });
          send({ e: loi });
        } else if (finalResult) {
          await ghiLogConsult({
            phien_ma: String(phien_ma ?? ""),
            lop: form.lop,
            kenh: "stream",
            thanh_cong: true,
            ms: Date.now() - batDau,
            che_do: cheDo,
            prompt_version: PROMPT_VERSION,
            model: mo,
            grounding: gopGrounding(finalResult, thongKeLoc),
          });
          send({ r: finalResult });
        } else {
          send({ e: "Đã có lỗi xảy ra, vui lòng thử lại." });
        }

        try {
          controller.close();
        } catch {
          // client already closed — ignore
        }
      },
    });

    return sseResponse(readStream);
  }

  // ---------- NON-STREAMING (JSON) ----------
  try {
    let thongKeLoc: ThongKeLoc | undefined;
    const result = await getCareerAdvice(form, {
      cheDo,
      onLoc: (t) => {
        thongKeLoc = t;
      },
    });
    await ghiLogConsult({
      phien_ma: String(phien_ma ?? ""),
      lop: form.lop,
      kenh: "json",
      thanh_cong: true,
      ms: Date.now() - batDau,
      che_do: cheDo,
      prompt_version: PROMPT_VERSION,
      model: mo,
      grounding: gopGrounding(result, thongKeLoc),
    });
    return NextResponse.json(result);
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : "Đã có lỗi xảy ra, vui lòng thử lại.";
    await ghiLogConsult({
      phien_ma: String(phien_ma ?? ""),
      lop: form.lop,
      kenh: "json",
      thanh_cong: false,
      ms: Date.now() - batDau,
      che_do: cheDo,
      prompt_version: PROMPT_VERSION,
      model: mo,
      loi: errorMessage,
    });
    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}