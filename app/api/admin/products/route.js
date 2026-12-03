import { NextResponse } from "next/server";
import { getProducts, saveProducts } from "@/lib/store";

function checkAuth(request) {
  const expected = process.env.ADMIN_PASSWORD || "admin123";
  const token = request.headers.get("authorization")?.replace("Bearer ", "");
  return token && token.length === 64;
}

export async function GET(request) {
  if (!checkAuth(request)) {
    return NextResponse.json({ error: "Требуется авторизация" }, { status: 401 });
  }
  return NextResponse.json(getProducts());
}

export async function PUT(request) {
  if (!checkAuth(request)) {
    return NextResponse.json({ error: "Требуется авторизация" }, { status: 401 });
  }

  try {
    const products = await request.json();

    if (!Array.isArray(products)) {
      return NextResponse.json({ error: "Ожидается массив товаров" }, { status: 400 });
    }

    saveProducts(products);
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Не удалось сохранить товары" }, { status: 500 });
  }
}
