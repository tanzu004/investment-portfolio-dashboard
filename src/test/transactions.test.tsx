import React from "react";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { describe, expect, it, vi } from "vitest";
import TransactionsPage from "@/app/transactions/page";
import { apiClient } from "@/lib/apiClient";

function renderWithQuery(ui: React.ReactElement) {
  const client = new QueryClient({
    defaultOptions: { queries: { retry: false }, mutations: { retry: false } },
  });
  return render(<QueryClientProvider client={client}>{ui}</QueryClientProvider>);
}

describe("TransactionsPage", () => {
  it("renders fetched transactions and validates new order input", async () => {
    const user = userEvent.setup();
    const getSpy = vi.spyOn(apiClient, "get").mockResolvedValue({
      data: {
        transactions: [
          {
            id: "TX-1041",
            date: "2026-12-03",
            symbol: "AAPL",
            type: "BUY",
            shares: 10,
            price: 224.5,
            status: "COMPLETED",
          },
        ],
      },
    });

    renderWithQuery(<TransactionsPage />);

    await waitFor(() => {
      expect(screen.getByText("TX-1041")).toBeInTheDocument();
    });

    await user.click(screen.getByRole("button", { name: /add order/i }));
    expect(screen.getByRole("alert")).toHaveTextContent(/valid symbol/i);

    getSpy.mockRestore();
  });

  it("submits a new transaction via POST /transactions", async () => {
    const user = userEvent.setup();
    const getSpy = vi.spyOn(apiClient, "get").mockResolvedValue({
      data: { transactions: [] },
    });
    const postSpy = vi.spyOn(apiClient, "post").mockResolvedValueOnce({
      data: {
        transaction: {
          id: "TX-2001",
          date: "2026-12-07",
          symbol: "NVDA",
          type: "BUY",
          shares: 5,
          price: 140,
          status: "COMPLETED",
        },
      },
    });

    renderWithQuery(<TransactionsPage />);

    await waitFor(() => {
      expect(screen.getByText(/no transactions yet/i)).toBeInTheDocument();
    });

    await user.type(screen.getByLabelText(/symbol/i), "nvda");
    await user.type(screen.getByLabelText(/shares/i), "5");
    await user.type(screen.getByLabelText(/price/i), "140");
    await user.click(screen.getByRole("button", { name: /add order/i }));

    await waitFor(() => {
      expect(postSpy).toHaveBeenCalledWith("/transactions", {
        symbol: "NVDA",
        type: "BUY",
        shares: 5,
        price: 140,
      });
    });

    getSpy.mockRestore();
    postSpy.mockRestore();
  });
});
