"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import { usePortfolio } from "@/hooks/usePortfolioData";
import { EmptyState, ErrorState, LoadingState } from "@/components/QueryState";

const PortfolioCharts = dynamic(() => import("@/components/PortfolioCharts"), {
  ssr: false,
  loading: () => <LoadingState label="Loading charts..." />,
});

export default function PortfolioPage() {
  const [simulateError, setSimulateError] = useState(false);
  const [showEmpty, setShowEmpty] = useState(false);
  const { data, isLoading, isError, error, refetch } = usePortfolio({
    simulateError,
    empty: showEmpty,
  });

  const totalGain = data ? data.totalValue - data.totalCost : 0;
  const totalGainPct = data && data.totalCost > 0 ? (totalGain / data.totalCost) * 100 : 0;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Portfolio Overview</h1>
          <p className="text-sm text-slate-500">Track holdings, cumulative returns, and asset allocation.</p>
        </div>
        <div className="flex items-center gap-2 text-xs">
          <button
            type="button"
            onClick={() => {
              setSimulateError((v) => !v);
              setShowEmpty(false);
            }}
            className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 font-medium text-slate-700 hover:bg-slate-50"
          >
            {simulateError ? "Clear Error" : "Simulate Error"}
          </button>
          <button
            type="button"
            onClick={() => {
              setShowEmpty((v) => !v);
              setSimulateError(false);
            }}
            className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 font-medium text-slate-700 hover:bg-slate-50"
          >
            {showEmpty ? "Load Holdings" : "Simulate Empty"}
          </button>
        </div>
      </div>

      {isLoading && <LoadingState label="Loading portfolio holdings..." />}

      {isError && (
        <ErrorState
          message={error instanceof Error ? error.message : "Failed to load portfolio"}
          onRetry={() => {
            setSimulateError(false);
            refetch();
          }}
        />
      )}

      {!isLoading && !isError && data && data.holdings.length === 0 && (
        <EmptyState
          title="No holdings in your portfolio"
          description="Record a BUY transaction on the Transactions page to start tracking your investments."
        />
      )}

      {!isLoading && !isError && data && data.holdings.length > 0 && (
        <>
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
              <p className="text-xs font-medium uppercase tracking-wide text-slate-500">Total Value</p>
              <p className="mt-1 text-2xl font-bold text-slate-900">
                ${data.totalValue.toLocaleString(undefined, { maximumFractionDigits: 2 })}
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
              <p className="text-xs font-medium uppercase tracking-wide text-slate-500">Total Return</p>
              <p className={`mt-1 text-2xl font-bold ${totalGain >= 0 ? "text-emerald-600" : "text-rose-600"}`}>
                {totalGain >= 0 ? "+" : ""}${totalGain.toLocaleString(undefined, { maximumFractionDigits: 2 })} (
                {totalGainPct.toFixed(2)}%)
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
              <p className="text-xs font-medium uppercase tracking-wide text-slate-500">Day&apos;s Gain</p>
              <p className={`mt-1 text-2xl font-bold ${data.dayGain >= 0 ? "text-emerald-600" : "text-rose-600"}`}>
                {data.dayGain >= 0 ? "+" : ""}${data.dayGain.toLocaleString(undefined, { maximumFractionDigits: 2 })} (
                {data.dayGainPct.toFixed(2)}%)
              </p>
            </div>
          </div>

          <PortfolioCharts holdings={data.holdings} history={data.history} />

          <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
            <div className="border-b border-slate-200 px-5 py-4">
              <h2 className="text-base font-semibold text-slate-900">Holdings</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                  <tr>
                    <th className="px-5 py-3">Asset</th>
                    <th className="px-5 py-3">Class</th>
                    <th className="px-5 py-3 text-right">Shares</th>
                    <th className="px-5 py-3 text-right">Avg Cost</th>
                    <th className="px-5 py-3 text-right">Price</th>
                    <th className="px-5 py-3 text-right">Market Value</th>
                    <th className="px-5 py-3 text-right">24h</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {data.holdings.map((h) => {
                    const value = h.shares * h.currentPrice;
                    return (
                      <tr key={h.symbol} className="hover:bg-slate-50">
                        <td className="px-5 py-3.5">
                          <div className="font-semibold text-slate-900">{h.symbol}</div>
                          <div className="text-xs text-slate-500">{h.name}</div>
                        </td>
                        <td className="px-5 py-3.5 text-slate-600">{h.assetClass}</td>
                        <td className="px-5 py-3.5 text-right tabular-nums">{h.shares}</td>
                        <td className="px-5 py-3.5 text-right tabular-nums">${h.avgCost.toLocaleString()}</td>
                        <td className="px-5 py-3.5 text-right tabular-nums">${h.currentPrice.toLocaleString()}</td>
                        <td className="px-5 py-3.5 text-right font-medium tabular-nums">
                          ${value.toLocaleString(undefined, { maximumFractionDigits: 2 })}
                        </td>
                        <td
                          className={`px-5 py-3.5 text-right font-medium tabular-nums ${
                            h.dailyChangePct >= 0 ? "text-emerald-600" : "text-rose-600"
                          }`}
                        >
                          {h.dailyChangePct >= 0 ? "+" : ""}
                          {h.dailyChangePct.toFixed(2)}%
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </section>
        </>
      )}
    </div>
  );
}
