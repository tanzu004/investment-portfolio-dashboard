import React from "react";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { describe, expect, it, vi } from "vitest";
import LoginPage from "@/app/login/page";
import { apiClient } from "@/lib/apiClient";

function renderWithQuery(ui: React.ReactElement) {
  const client = new QueryClient({
    defaultOptions: { queries: { retry: false }, mutations: { retry: false } },
  });
  return render(<QueryClientProvider client={client}>{ui}</QueryClientProvider>);
}

describe("LoginPage", () => {
  it("shows validation error for invalid email or short password", async () => {
    const user = userEvent.setup();
    renderWithQuery(<LoginPage />);

    await user.type(screen.getByLabelText(/email/i), "invalid");
    await user.type(screen.getByLabelText(/password/i), "123");
    await user.click(screen.getByRole("button", { name: /sign in/i }));

    expect(screen.getByRole("alert")).toHaveTextContent(/valid email/i);
  });

  it("submits valid credentials and displays signed-in user", async () => {
    const user = userEvent.setup();
    const postSpy = vi.spyOn(apiClient, "post").mockResolvedValueOnce({
      data: {
        token: "mock-token",
        user: { name: "Tanzeel Hashmi", email: "tanzeel@example.com" },
      },
    });

    renderWithQuery(<LoginPage />);

    await user.type(screen.getByLabelText(/email/i), "tanzeel@example.com");
    await user.type(screen.getByLabelText(/password/i), "secret123");
    await user.click(screen.getByRole("button", { name: /sign in/i }));

    await waitFor(() => {
      expect(screen.getByRole("status")).toHaveTextContent("Signed in as Tanzeel Hashmi");
    });

    expect(postSpy).toHaveBeenCalledWith("/auth/login", {
      email: "tanzeel@example.com",
      password: "secret123",
    });
    postSpy.mockRestore();
  });
});
