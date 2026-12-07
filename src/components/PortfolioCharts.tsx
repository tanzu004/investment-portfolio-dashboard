"use client";

import React from "react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Holding, PortfolioHistoryPoint } from "@/types/portfolio";

const COLORS = ["#4f46e5", "#0ea5e9", "#10b981", "#f59e0b"];

export default function PortfolioCharts({
  holdings,
  history,
}: {
  holdings: Holding[];
  history: PortfolioHistoryPoint[];
}) {
  const allocationMap = holdings.reduce<Record<string, number>>((acc, h) => {
    const val = h.shares * h.currentPrice;
    acc[h.assetClass] = (acc[h.assetClass] ?? 0) + val;
    return acc;
  }, {});

  const allocationData = Object.entries(allocationMap).map(([name, value]) => ({
    name,
    value: Number(value.toFixed(2)),
  }));

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-2">
        <h2 className="text-base font-semibold text-slate-900">Portfolio Performance vs Benchmark</h2>
        <p className="text-xs text-slate-500">6-month cumulative value (USD)</p>
        <div className="mt-4 h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={history} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="month" stroke="#64748b" fontSize={12} />
              <YAxis stroke="#64748b" fontSize={12} tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`} />
              <Tooltip formatter={(v: number) => `$${v.toLocaleString()}`} />
              <Area
                type="monotone"
                dataKey="value"
                name="Portfolio"
                stroke="#4f46e5"
                fill="#eef2ff"
                strokeWidth={2}
              />
              <Area
                type="monotone"
                dataKey="benchmark"
                name="S&P 500"
                stroke="#0ea5e9"
                fill="transparent"
                strokeWidth={2}
                strokeDasharray="4 4"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </section>

      <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <h2 className="text-base font-semibold text-slate-900">Asset Allocation</h2>
        <p className="text-xs text-slate-500">Distribution by asset class</p>
        <div className="mt-4 h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={allocationData}
                dataKey="value"
                nameKey="name"
                innerRadius={52}
                outerRadius={82}
                paddingAngle={3}
              >
                {allocationData.map((entry, idx) => (
                  <Cell key={entry.name} fill={COLORS[idx % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip formatter={(v: number) => `$${v.toLocaleString()}`} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </section>
    </div>
  );
}
