import { NextResponse } from "next/server";

import { chatReply, streamChatReply } from "@/lib/ai";
import type { ChatMessage } from "@/lib/ai";
import { kiemTraGioiHan } from "@/lib/rate-limit";
import { buildDiemChuanContext, buildToHopContext, buildTraCuuContext } from "@/lib/prompt";
import { cauTraLoiTuChoi } from "@/lib/chat-guard";
import { hoiVeDiem, timDiemChuan, timTheoCauHoi, timToHopTheoMon } from "@/lib/tra-cuu";

export const runtime = "nodejs";

const MAX_MESSAGES = 30;
const MAX_CONTENT_LEN = 5000;
const MAX_CONTEXT_LEN = 2000;

const encoder = new TextEncoder();

function isValidRole(value: unknown): value is ChatMessage["role"] {
  return value === "user" || value === "assistant";
}

function isValidChatRequest(body: unknown): body is {
  messages: ChatMessage[];
  context?: string;
  stream?: boolean;
} {
  if (typeof body !== "object" || body === null) return false;
  const obj = body as Record<string, unknown>;
  if (!Array.isArray(obj.messages) || obj.messages.length === 0) return false;
  if (obj.messages.length > MAX_MESSAGES) return false;
  if (obj.stream !== undefined && typeof obj.stream !== "boolean") return false;
  const messagesOk = obj.messages.every(
    (m) =>
      typeof m === "object" &&
      m !== null &&
      isValidRole((m as ChatMessage).role) &&
      typeof (m as ChatMessage).content === "string" &&
      (m as ChatMessage).content.trim().length > 0 &&
      (m as ChatMessage).content.length <= MAX_CONTENT_LEN,
  );
  if (!messagesOk) return false;
  const { context } = obj;
  if (context === undefined) return true;
  // Empty context is fine (student profile may not be filled yet)
  return typeof context === "string" && context.length <= MAX_CONTEXT_LEN;
}

export async function POST(request: Request) {
  const biChan = kiemTraGioiHan(request, "chat");
  if (biChan) {
    return NextResponse.json({ error: biChan }, { status: 429 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Dữ liệu gửi lên không hợp lệ." }, { status: 400 });
  }

  if (!isValidChatRequest(body)) {
    return NextResponse.json(
      { error: "Tin nhắn không hợp lệ hoặc quá dài." },
      { status: 400 },
    );
  }

  const messages = body.messages;
  const contextGoc = body.context?.trim() ?? "";
  const { stream } = body;

  // Chặn cứng: câu hỏi rõ ràng ngoài phạm vi hướng nghiệp/học hành thì trả lời
  // từ chối sẵn, không gọi model (tiết kiệm chi phí, chắc chắn không lọt).
  const cauHoiGanNhat = [...messages].reverse().find((m) => m.role === "user")?.content ?? "";
  const tuChoi = cauTraLoiTuChoi(cauHoiGanNhat);
  if (tuChoi) {
    return NextResponse.json({ reply: tuChoi });
  }

  // Lấy các câu trao đổi gần nhất để tra cứu dữ liệu trường và điểm chuẩn thực tế
  // (dùng 8 tin nhắn để câu hỏi nối tiếp như "bao nhiêu điểm" vẫn nhớ ngành/trường).
  const doanChatGan = messages
    .slice(-8)
    .map((m) => m.content)
    .join("\n");
  // ALWAYS try to find degree data for better user experience
  const ketQuaDiem = timDiemChuan(doanChatGan, 10);
  const dongTraCuu = timTheoCauHoi(doanChatGan);
  const dongToHop = timToHopTheoMon(doanChatGan);
  // Build context WITH degree data section
  const diemContext = ketQuaDiem && ketQuaDiem.dong.length > 0
    ? buildDiemChuanContext(ketQuaDiem)
    : "";
  const context = [
    contextGoc,
    buildToHopContext(dongToHop),
    diemContext,
    dongTraCuu.length > 0 ? buildTraCuuContext(dongTraCuu) : "",
  ]
    .filter(Boolean)
    .join("\n\n")
    .slice(0, 8000);

  // ---------- STREAMING (SSE): trả lời token by token ----------
  if (stream === true) {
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

        try {
          await streamChatReply(messages, context, (ev) => {
            switch (ev.type) {
              case "delta":
                send({ d: ev.delta });
                break;
              case "done":
                send({ done: true });
                break;
              case "error":
                send({ e: ev.error });
                break;
            }
          });
        } catch (err) {
          send({
            e: err instanceof Error ? err.message : "Đã có lỗi xảy ra, vui lòng thử lại.",
          });
        } finally {
          try {
            controller.close();
          } catch {
            // client already closed — ignore
          }
        }
      },
    });

    return new Response(readStream, {
      headers: {
        "Content-Type": "text/event-stream; charset=utf-8",
        "Cache-Control": "no-cache, no-transform",
        Connection: "keep-alive",
        "X-Accel-Buffering": "no",
      },
    });
  }

  // ---------- NON-STREAMING (JSON) ----------
  try {
    const reply = await chatReply(messages, context);
    return NextResponse.json({ reply });
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : "Đã có lỗi xảy ra, vui lòng thử lại.";
    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}