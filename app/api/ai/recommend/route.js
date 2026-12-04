import { NextResponse } from "next/server";
import { getSettings } from "@/lib/store";

export const dynamic = "force-dynamic";

function parseJson(text) {
  try {
    return JSON.parse(text);
  } catch {}
  const cleaned = text.replace(/```json/gi, "").replace(/```/g, "").trim();
  const start = cleaned.indexOf("{");
  const end = cleaned.lastIndexOf("}");
  if (start !== -1 && end > start) {
    try {
      return JSON.parse(cleaned.slice(start, end + 1));
    } catch {}
  }
  return null;
}

export async function POST(request) {
  const settings = await getSettings();
  const ai = settings.ai || {};

  if (!ai.baseUrl || !ai.apiKey || !ai.model) {
    return NextResponse.json(
      { error: "Подбор через ИИ ещё не настроен. Укажите API нейросети в панели администратора.", needsSetup: true },
      { status: 400 }
    );
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Некорректный запрос" }, { status: 400 });
  }

  const { make, model, device, year, vin } = body || {};
  if (!make || !model || !device || !year) {
    return NextResponse.json({ error: "Укажите марку, модель, тип прибора и год выпуска" }, { status: 400 });
  }

  const userMessage = [
    `Марка: ${make}`,
    `Модель: ${model}`,
    `Тип светового прибора: ${device}`,
    `Год выпуска: ${year}`,
    vin ? `VIN: ${vin}` : "VIN: не указан"
  ].join("\n");

  try {
    const res = await fetch(`${String(ai.baseUrl).replace(/\/+$/, "")}/chat/completions`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${ai.apiKey}`
      },
      body: JSON.stringify({
        model: ai.model,
        messages: [
          { role: "system", content: ai.systemPrompt },
          { role: "user", content: userMessage }
        ],
        temperature: 0.3,
        max_tokens: 500
      }),
      signal: AbortSignal.timeout(60000)
    });

    if (!res.ok) {
      return NextResponse.json(
        { error: `Нейросеть вернула ошибку ${res.status}. Проверьте настройки ИИ в админке.` },
        { status: 502 }
      );
    }

    const data = await res.json();
    const content = data?.choices?.[0]?.message?.content || "";
    const parsed = parseJson(content);

    if (parsed && typeof parsed === "object") {
      return NextResponse.json(parsed);
    }
    return NextResponse.json({ raw: content || "Нейросеть не вернула ответ." });
  } catch (err) {
    const message =
      err?.name === "TimeoutError"
        ? "Нейросеть не ответила за 60 секунд. Попробуйте ещё раз или выберите более быструю модель в настройках ИИ."
        : "Не удалось связаться с нейросетью. Проверьте baseUrl и ключ API в админке.";
    return NextResponse.json({ error: message }, { status: 502 });
  }
}
