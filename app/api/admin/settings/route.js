import { NextResponse } from "next/server";
import { getSettings, saveSettings } from "@/lib/store";

export const dynamic = "force-dynamic";

function checkAuth(request) {
  const token = request.headers.get("authorization")?.replace("Bearer ", "");
  return token && token.length === 64;
}

export async function GET(request) {
  if (!checkAuth(request)) {
    return NextResponse.json({ error: "Требуется авторизация" }, { status: 401 });
  }
  const settings = await getSettings();
  const ai = settings.ai || {};
  return NextResponse.json({
    ai: {
      baseUrl: ai.baseUrl || "",
      model: ai.model || "",
      systemPrompt: ai.systemPrompt || "",
      apiKeySet: Boolean(ai.apiKey),
      apiKeyPreview: ai.apiKey ? ai.apiKey.slice(0, 4) + "..." : ""
    }
  });
}

export async function PUT(request) {
  if (!checkAuth(request)) {
    return NextResponse.json({ error: "Требуется авторизация" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const incoming = body.ai || {};
    const current = await getSettings();

    const nextAi = {
      ...current.ai,
      baseUrl: (incoming.baseUrl || "").trim(),
      model: (incoming.model || "").trim(),
      systemPrompt: incoming.systemPrompt !== undefined ? incoming.systemPrompt : current.ai.systemPrompt
    };
    if (incoming.apiKey && incoming.apiKey.trim()) {
      nextAi.apiKey = incoming.apiKey.trim();
    }

    await saveSettings({ ...current, ai: nextAi });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Не удалось сохранить настройки" }, { status: 500 });
  }
}
