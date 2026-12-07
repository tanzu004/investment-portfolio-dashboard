"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { apiClient } from "@/lib/apiClient";
import {
  LoginPayload,
  LoginResponse,
  PortfolioResponse,
  Transaction,
  WatchlistItem,
} from "@/types/portfolio";

export function usePortfolio(options?: { simulateError?: boolean; empty?: boolean }) {
  return useQuery({
    queryKey: ["portfolio", options?.simulateError ?? false, options?.empty ?? false],
    queryFn: async () => {
      const { data } = await apiClient.get<PortfolioResponse>("/portfolio", {
        params: {
          simulateError: options?.simulateError || undefined,
          empty: options?.empty || undefined,
        },
      });
      return data;
    },
  });
}

export function useWatchlist(options?: { simulateError?: boolean; empty?: boolean }) {
  return useQuery({
    queryKey: ["watchlist", options?.simulateError ?? false, options?.empty ?? false],
    queryFn: async () => {
      const { data } = await apiClient.get<{ items: WatchlistItem[] }>("/watchlist", {
        params: {
          simulateError: options?.simulateError || undefined,
          empty: options?.empty || undefined,
        },
      });
      return data.items;
    },
  });
}

export function useTransactions(options?: { simulateError?: boolean; empty?: boolean }) {
  return useQuery({
    queryKey: ["transactions", options?.simulateError ?? false, options?.empty ?? false],
    queryFn: async () => {
      const { data } = await apiClient.get<{ transactions: Transaction[] }>("/transactions", {
        params: {
          simulateError: options?.simulateError || undefined,
          empty: options?.empty || undefined,
        },
      });
      return data.transactions;
    },
  });
}

export function useCreateTransaction() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (payload: Omit<Transaction, "id" | "date" | "status">) => {
      const { data } = await apiClient.post<{ transaction: Transaction }>("/transactions", payload);
      return data.transaction;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["transactions"] });
      queryClient.invalidateQueries({ queryKey: ["portfolio"] });
    },
  });
}

export function useLogin() {
  return useMutation({
    mutationFn: async (payload: LoginPayload) => {
      const { data } = await apiClient.post<LoginResponse>("/auth/login", payload);
      if (typeof window !== "undefined") {
        window.localStorage.setItem("portfolio_token", data.token);
        window.localStorage.setItem("portfolio_user", JSON.stringify(data.user));
      }
      return data;
    },
  });
}
