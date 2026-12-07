import { Holding, PortfolioHistoryPoint, Transaction, WatchlistItem } from "@/types/portfolio";

export const initialHoldings: Holding[] = [
  {
    symbol: "AAPL",
    name: "Apple Inc.",
    assetClass: "Equity",
    shares: 32,
    avgCost: 172.5,
    currentPrice: 228.4,
    dailyChangePct: 1.42,
  },
  {
    symbol: "VOO",
    name: "Vanguard S&P 500 ETF",
    assetClass: "ETF",
    shares: 24,
    avgCost: 410.0,
    currentPrice: 534.2,
    dailyChangePct: 0.78,
  },
  {
    symbol: "MSFT",
    name: "Microsoft Corp.",
    assetClass: "Equity",
    shares: 15,
    avgCost: 345.0,
    currentPrice: 438.9,
    dailyChangePct: -0.35,
  },
  {
    symbol: "BND",
    name: "Vanguard Total Bond ETF",
    assetClass: "Bond",
    shares: 65,
    avgCost: 72.4,
    currentPrice: 73.1,
    dailyChangePct: 0.12,
  },
  {
    symbol: "BTC",
    name: "Bitcoin Spot Trust",
    assetClass: "Crypto",
    shares: 0.08,
    avgCost: 58000,
    currentPrice: 91200,
    dailyChangePct: 2.95,
  },
];

export const portfolioHistory: PortfolioHistoryPoint[] = [
  { month: "Jul", value: 28400, benchmark: 27900 },
  { month: "Aug", value: 29850, benchmark: 28700 },
  { month: "Sep", value: 29120, benchmark: 28400 },
  { month: "Oct", value: 32400, benchmark: 30900 },
  { month: "Nov", value: 35800, benchmark: 33200 },
  { month: "Dec", value: 38764, benchmark: 35100 },
];

export const initialWatchlist: WatchlistItem[] = [
  { symbol: "NVDA", name: "NVIDIA Corp.", sector: "Semiconductors", price: 142.6, changePct: 2.34, targetPrice: 150 },
  { symbol: "GOOGL", name: "Alphabet Inc.", sector: "Technology", price: 184.2, changePct: 0.91, targetPrice: 195 },
  { symbol: "QQQ", name: "Invesco QQQ Trust", sector: "Index ETF", price: 512.8, changePct: 1.15, targetPrice: 525 },
  { symbol: "AMZN", name: "Amazon.com Inc.", sector: "Consumer", price: 214.5, changePct: -0.48, targetPrice: 230 },
];

export const initialTransactions: Transaction[] = [
  { id: "TX-1041", date: "2026-12-03", symbol: "AAPL", type: "BUY", shares: 10, price: 224.5, status: "COMPLETED" },
  { id: "TX-1040", date: "2026-11-28", symbol: "VOO", type: "BUY", shares: 4, price: 528.0, status: "COMPLETED" },
  { id: "TX-1039", date: "2026-11-19", symbol: "MSFT", type: "SELL", shares: 3, price: 432.1, status: "COMPLETED" },
  { id: "TX-1038", date: "2026-11-10", symbol: "BND", type: "BUY", shares: 25, price: 72.9, status: "COMPLETED" },
];
