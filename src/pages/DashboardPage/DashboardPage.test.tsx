import { render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { MemoryRouter } from "react-router-dom"; //нужен, если внутри компонентов используются Link, NavLink и другие возможности React Router, позволяет тестировать маршрутизацию без браузерного URL
import { DashboardPage } from "./DashboardPage";
import type { AppData } from "../../types";

const mockData: AppData = {
  moodEntries: [
    {
      createdAt: new Date().toISOString(),
      mood: 2,
      sleepHours: 9,
      feelings: ["Happy"],
      journalEntry: "Had a great day!",
    },
  ],
  moodQuotes: {
    [-2]: ["Very sad quote"],
    [-1]: ["Sad quote"],
    [0]: ["Neutral quote"],
    [1]: ["Happy quote"],
    [2]: ["Very happy quote"],
  },
};

function mockFetch(data: AppData) {
  vi.stubGlobal(
    "fetch",
    vi.fn().mockResolvedValue({
      ok: true,
      json: async () => data,
    }),
  );
}

afterEach(() => vi.unstubAllGlobals());

describe("DashboardPage", () => {
  it("loads JSON data and displays the dashboard", async () => {
    mockFetch(mockData);

    render(
      <MemoryRouter>
        <DashboardPage />
      </MemoryRouter>,
    );

    expect(
      await screen.findByText("Mood and sleep trends"),
    ).toBeInTheDocument();
    expect(fetch).toHaveBeenCalledWith("/data.json");
  });

  it("shows an error when loading fails", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockRejectedValue(new Error("Failed to load Data")),
    );

    render(
      <MemoryRouter>
        <DashboardPage />
      </MemoryRouter>,
    );

    expect(await screen.findByText("Something went wrong")).toBeInTheDocument();
    expect(screen.getByText("Please reload the page to try again."));
  });

  it("shows log button and hides today's mood when no check-in exists", async () => {
    const entriesWithoutToday: AppData = {
      ...mockData,
      moodEntries: [
        {
          ...mockData.moodEntries[0],
          createdAt: "2025-03-20T09:00:00Z",
        },
      ],
    };
    mockFetch(entriesWithoutToday);

    render(
      <MemoryRouter>
        <DashboardPage />
      </MemoryRouter>,
    );

    expect(
      await screen.findByRole("button", { name: /log today's mood/i }),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("heading", { name: /I'm feeling/i }),
    ).not.toBeInTheDocument();
  });
});
