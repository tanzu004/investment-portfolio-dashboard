import { NextResponse } from "next/server";
import { initialHoldings, portfolioHistory } from "@/data/mockPortfolio";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  if (searchParams.get("simulateError") === "true") {
    return NextResponse.json({ message: "Failed to load portfolio data" }, { status: 500 });
  }
  if (searchParams.get("empty") === "true") {
    return NextResponse.json({
      totalValue: 0,
      totalCost: 0,
      dayGain: 0,
      dayGainPct: 0,
      holdings: [],
      history: [],
    });
  }

  const totalValue = initialHoldings.reduce((sum, h) => sum + h.shares * h.currentPrice, 0);
  const totalCost = initialHoldings.reduce((sum, h) => sum + h.shares * h.avgCost, 0);
  const dayGain = initialHoldings.reduce(
    (sum, h) => sum + h.shares * h.currentPrice * (h.dailyChangePct / 100),
    0
  );
  const dayGainPct = totalValue > 0 ? (dayGain / totalValue) * 100 : 0;

  return NextResponse.json({
    totalValue,
    totalCost,
    dayGain,
    dayGainPct,
    holdings: initialHoldings,
    history: portfolioHistory,
  });
}
