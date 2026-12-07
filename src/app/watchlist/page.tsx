"use client";

import React, { useState } from "react";
import { useWatchlist } from "@/hooks/usePortfolioData";
import { EmptyState, ErrorState, LoadingState } from "@/components/QueryState";

export default function WatchlistPage() {
  const [search, setSearch] = useState("");
  const { data, isLoading, isError, error, refetch } = useWatchlist();

  const filtered = (data ?? []).filter(
    (item) =>
      item.symbol.toLowerCase().includes(search.toLowerCase()) ||
      item.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Watchlist</h1>
          <p className="text-sm text-slate-500">Monitor target prices and daily momentum.</p>
        </div>
        <input
          type="search"
          aria-label="Filter watchlist"
          placeholder="Filter by symbol or name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200 sm:w-64"
        />
      </div>

      {isLoading && <LoadingState label="Loading watchlist..." />}
      {isError && (
        <ErrorState
          message={error instanceof Error ? error.message : "Failed to load watchlist"}
          onRetry={() => refetch()}
        />
      )}
      {!isLoading && !isError && filtered.length === 0 && (
        <EmptyState
          title="No matching watchlist assets"
          description="Try clearing your search filter to view tracked symbols."
        />
      )}

      {!isLoading && !isError && filtered.length > 0 && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {filtered.map((item) => (
            <article key={item.symbol} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex items-start justify-between">
                <div>
                  <h2 className="text-lg font-bold text-slate-900">{item.symbol}</h2>
                  <p className="text-xs text-slate-500">{item.name}</p>
                </div>
                <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-600">
                  {item.sector}
                </span>
              </div>
              <div className="mt-4 flex items-baseline justify-between">
                <span className="text-xl font-bold tabular-nums text-slate-900">${item.price.toFixed(2)}</span>
                <span
                  className={`text-sm font-semibold tabular-nums ${
                    item.changePct >= 0 ? "text-emerald-600" : "text-rose-600"
                  }`}
                >
                  {item.changePct >= 0 ? "+" : ""}
                  {item.changePct.toFixed(2)}%
                </span>
              </div>
              <p className="mt-2 text-xs text-slate-500">Target Price: ${item.targetPrice.toFixed(2)}</p>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
