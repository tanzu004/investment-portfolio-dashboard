import { NextResponse } from "next/server";
import { initialTransactions } from "@/data/mockPortfolio";
import { Transaction } from "@/types/portfolio";

const transactionsStore: Transaction[] = [...initialTransactions];

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  if (searchParams.get("simulateError") === "true") {
    return NextResponse.json({ message: "Unable to fetch transactions" }, { status: 500 });
  }
  if (searchParams.get("empty") === "true") {
    return NextResponse.json({ transactions: [] });
  }
  return NextResponse.json({ transactions: transactionsStore });
}

export async function POST(request: Request) {
  const body = await request.json();
  const { symbol, type, shares, price } = body as Partial<Transaction>;

  if (!symbol || !type || !shares || !price || shares <= 0 || price <= 0) {
    return NextResponse.json({ message: "Invalid transaction payload" }, { status: 400 });
  }

  const created: Transaction = {
    id: `TX-${Math.floor(1042 + Math.random() * 900)}`,
    date: new Date().toISOString().slice(0, 10),
    symbol: symbol.toUpperCase(),
    type,
    shares: Number(shares),
    price: Number(price),
    status: "COMPLETED",
  };

  transactionsStore.unshift(created);
  return NextResponse.json({ transaction: created }, { status: 201 });
}
