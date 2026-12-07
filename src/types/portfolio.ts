export interface Holding {
  symbol: string;
  name: string;
  assetClass: "Equity" | "ETF" | "Bond" | "Crypto";
  shares: number;
  avgCost: number;
  currentPrice: number;
  dailyChangePct: number;
}

export interface PortfolioHistoryPoint {
  month: string;
  value: number;
  benchmark: number;
}

export interface PortfolioResponse {
  totalValue: number;
  totalCost: number;
  dayGain: number;
  dayGainPct: number;
  holdings: Holding[];
  history: PortfolioHistoryPoint[];
}

export interface WatchlistItem {
  symbol: string;
  name: string;
  sector: string;
  price: number;
  changePct: number;
  targetPrice: number;
}

export interface Transaction {
  id: string;
  date: string;
  symbol: string;
  type: "BUY" | "SELL";
  shares: number;
  price: number;
  status: "COMPLETED" | "PENDING";
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  user: {
    name: string;
    email: string;
  };
}
