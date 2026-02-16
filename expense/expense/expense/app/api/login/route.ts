import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const { email } = await req.json();

  const role = email.includes("admin") ? "admin" : "user";

  return NextResponse.json({
    success: true,
    role,
  });
}
