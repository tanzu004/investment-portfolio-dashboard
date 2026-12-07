import { NextResponse } from "next/server";
import { initialWatchlist } from "@/data/mockPortfolio";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  if (searchParams.get("simulateError") === "true") {
    return NextResponse.json({ message: "Watchlist service unavailable" }, { status: 503 });
  }
  if (searchParams.get("empty") === "true") {
    return NextResponse.json({ items: [] });
  }
  return NextResponse.json({ items: initialWatchlist });
}
