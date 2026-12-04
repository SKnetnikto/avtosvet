import { NextResponse } from "next/server";
import { createToken, getAdminPassword } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function POST(request) {
  const { password } = await request.json();

  if (password !== getAdminPassword()) {
    return NextResponse.json({ error: "Неверный пароль" }, { status: 401 });
  }

  return NextResponse.json({ token: createToken() });
}
