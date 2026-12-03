import { NextResponse } from "next/server";
import { addOrder } from "@/lib/store";

export async function POST(request) {
  try {
    const body = await request.json();

    if (!body?.customer?.name || !body?.customer?.phone || !Array.isArray(body?.items) || !body.items.length) {
      return NextResponse.json({ error: "Некорректные данные заказа" }, { status: 400 });
    }

    const order = addOrder({
      customer: body.customer,
      items: body.items,
      total: body.total || body.items.reduce((sum, i) => sum + i.price * i.qty, 0)
    });

    return NextResponse.json({ id: order.id }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Не удалось сохранить заказ" }, { status: 500 });
  }
}
