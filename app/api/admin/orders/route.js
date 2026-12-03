import { NextResponse } from "next/server";
import { getOrders, updateOrderStatus } from "@/lib/store";

function checkAuth(request) {
  const token = request.headers.get("authorization")?.replace("Bearer ", "");
  return token && token.length === 64;
}

export async function GET(request) {
  if (!checkAuth(request)) {
    return NextResponse.json({ error: "Требуется авторизация" }, { status: 401 });
  }
  return NextResponse.json(getOrders());
}

export async function PATCH(request) {
  if (!checkAuth(request)) {
    return NextResponse.json({ error: "Требуется авторизация" }, { status: 401 });
  }

  try {
    const { id, status } = await request.json();
    const order = updateOrderStatus(id, status);
    if (!order) {
      return NextResponse.json({ error: "Заказ не найден" }, { status: 404 });
    }
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Не удалось обновить заказ" }, { status: 500 });
  }
}
