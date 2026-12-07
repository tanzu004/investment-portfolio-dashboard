import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const { email, password } = (await request.json()) as { email?: string; password?: string };

  if (!email || !password || password.length < 6) {
    return NextResponse.json({ message: "Invalid email or password" }, { status: 401 });
  }

  return NextResponse.json({
    token: "demo-jwt-token-portfolio-2026",
    user: {
      name: "Tanzeel Hashmi",
      email,
    },
  });
}
