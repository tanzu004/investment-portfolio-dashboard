"use client";

import React, { useState } from "react";
import { useCreateTransaction, useTransactions } from "@/hooks/usePortfolioData";
import { EmptyState, ErrorState, LoadingState } from "@/components/QueryState";

export default function TransactionsPage() {
  const { data, isLoading, isError, error, refetch } = useTransactions();
  const createTransaction = useCreateTransaction();

  const [symbol, setSymbol] = useState("");
  const [type, setType] = useState<"BUY" | "SELL">("BUY");
  const [shares, setShares] = useState("");
  const [price, setPrice] = useState("");
  const [formError, setFormError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    const parsedShares = Number(shares);
    const parsedPrice = Number(price);

    if (!symbol.trim() || parsedShares <= 0 || parsedPrice <= 0) {
      setFormError("Please enter a valid symbol, positive shares, and positive price.");
      return;
    }

    await createTransaction.mutateAsync({
      symbol: symbol.trim().toUpperCase(),
      type,
      shares: parsedShares,
      price: parsedPrice,
    });

    setSymbol("");
    setShares("");
    setPrice("");
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Transactions</h1>
        <p className="text-sm text-slate-500">Log buy/sell orders and review execution history.</p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="grid gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:grid-cols-5"
      >
        <div>
          <label htmlFor="tx-symbol" className="block text-xs font-medium text-slate-600">
            Symbol
          </label>
          <input
            id="tx-symbol"
            type="text"
            placeholder="AAPL"
            value={symbol}
            onChange={(e) => setSymbol(e.target.value)}
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm uppercase focus:border-indigo-500 focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="tx-type" className="block text-xs font-medium text-slate-600">
            Type
          </label>
          <select
            id="tx-type"
            value={type}
            onChange={(e) => setType(e.target.value as "BUY" | "SELL")}
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none"
          >
            <option value="BUY">BUY</option>
            <option value="SELL">SELL</option>
          </select>
        </div>
        <div>
          <label htmlFor="tx-shares" className="block text-xs font-medium text-slate-600">
            Shares
          </label>
          <input
            id="tx-shares"
            type="number"
            step="any"
            placeholder="10"
            value={shares}
            onChange={(e) => setShares(e.target.value)}
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="tx-price" className="block text-xs font-medium text-slate-600">
            Price ($)
          </label>
          <input
            id="tx-price"
            type="number"
            step="any"
            placeholder="225.00"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none"
          />
        </div>
        <div className="flex items-end">
          <button
            type="submit"
            disabled={createTransaction.isPending}
            className="w-full rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700 disabled:opacity-50"
          >
            {createTransaction.isPending ? "Submitting..." : "Add Order"}
          </button>
        </div>
        {formError && (
          <p role="alert" className="text-xs font-medium text-rose-600 sm:col-span-5">
            {formError}
          </p>
        )}
      </form>

      {isLoading && <LoadingState label="Loading transactions..." />}
      {isError && (
        <ErrorState
          message={error instanceof Error ? error.message : "Failed to load transactions"}
          onRetry={() => refetch()}
        />
      )}
      {!isLoading && !isError && data && data.length === 0 && (
        <EmptyState title="No transactions yet" description="Submit your first buy or sell order above." />
      )}

      {!isLoading && !isError && data && data.length > 0 && (
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                <tr>
                  <th className="px-5 py-3">ID</th>
                  <th className="px-5 py-3">Date</th>
                  <th className="px-5 py-3">Symbol</th>
                  <th className="px-5 py-3">Type</th>
                  <th className="px-5 py-3 text-right">Shares</th>
                  <th className="px-5 py-3 text-right">Price</th>
                  <th className="px-5 py-3 text-right">Total</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {data.map((tx) => (
                  <tr key={tx.id}>
                    <td className="px-5 py-3 font-mono text-xs text-slate-500">{tx.id}</td>
                    <td className="px-5 py-3 text-slate-600">{tx.date}</td>
                    <td className="px-5 py-3 font-semibold text-slate-900">{tx.symbol}</td>
                    <td className="px-5 py-3">
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                          tx.type === "BUY" ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-700"
                        }`}
                      >
                        {tx.type}
                      </span>
                    </td>
                    <td className="px-5 py-3 text-right tabular-nums">{tx.shares}</td>
                    <td className="px-5 py-3 text-right tabular-nums">${tx.price.toFixed(2)}</td>
                    <td className="px-5 py-3 text-right font-medium tabular-nums">
                      ${(tx.shares * tx.price).toLocaleString(undefined, { maximumFractionDigits: 2 })}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
