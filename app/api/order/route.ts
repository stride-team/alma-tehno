import { isPreview } from "@/data/site";
import { NextResponse } from "next/server";
import { orderSchema, orderText } from "@/lib/order";

/**
 * Приём заказа. Если заданы TELEGRAM_BOT_TOKEN и TELEGRAM_CHAT_ID —
 * заказ отправляется менеджеру в Telegram. Сюда же позже подключается
 * онлайн-оплата или CRM.
 */
export async function POST(req: Request) {
  if (isPreview) return NextResponse.json(
    { ok: false, error: "В демоверсии заказы не принимаются" }, { status: 503 }
  );
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Некорректный запрос" }, { status: 400 });
  }
  const parsed = orderSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: "Проверьте данные формы", issues: parsed.error.issues }, { status: 422 });
  }
  const id = `A-${Date.now().toString(36).toUpperCase().slice(-6)}`;
  const text = orderText(parsed.data, id);

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chat = process.env.TELEGRAM_CHAT_ID;
  let delivered = false;
  if (token && chat) {
    try {
      const r = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ chat_id: chat, text }),
      });
      delivered = r.ok;
    } catch {
      delivered = false;
    }
  }
  if (!delivered) return NextResponse.json(
    { ok: false, error: "Заказ не отправлен. Попробуйте отправить его через WhatsApp." }, { status: 503 }
  );
  return NextResponse.json({ ok: true, id, delivered });
}
