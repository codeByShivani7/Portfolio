import type {
  PriceMap,
  Transaction,
} from "../types";

const STOCKS = [
  "RELIANCE",
  "INFY",
  "TCS",
  "HDFCBANK",
  "ICICIBANK",
];

function generatePrices(): PriceMap {
  const prices: PriceMap = {};

  STOCKS.forEach((stock, index) => {
    prices[stock] = {};

    let currentPrice =
      1000 + index * 500;

    const current = new Date(
      "2023-01-02"
    );

    const end = new Date(
      "2025-12-31"
    );

    while (current <= end) {
      const day = current.getDay();

      const isWeekend =
        day === 0 || day === 6;

      if (!isWeekend) {
        currentPrice =
          currentPrice *
          (1 +
            (Math.random() - 0.5) *
              0.03);

        prices[stock][
          current
            .toISOString()
            .split("T")[0]
        ] = Number(
          currentPrice.toFixed(2)
        );
      }

      current.setDate(
        current.getDate() + 1
      );
    }
  });

  return prices;
}

export const prices =
  generatePrices();

export const transactions: Transaction[] =
  [
    {
      date: "2023-01-10",
      symbol: "RELIANCE",
      action: "BUY",
      qty: 10,
    },
    {
      date: "2023-02-15",
      symbol: "INFY",
      action: "BUY",
      qty: 20,
    },
    {
      date: "2023-04-20",
      symbol: "TCS",
      action: "BUY",
      qty: 8,
    },
    {
      date: "2023-08-10",
      symbol: "INFY",
      action: "SELL",
      qty: 5,
    },
    {
      date: "2024-01-15",
      symbol: "HDFCBANK",
      action: "BUY",
      qty: 15,
    },
    {
      date: "2024-05-22",
      symbol: "RELIANCE",
      action: "BUY",
      qty: 5,
    },
    {
      date: "2024-09-18",
      symbol: "ICICIBANK",
      action: "BUY",
      qty: 12,
    },
    {
      date: "2025-02-12",
      symbol: "TCS",
      action: "SELL",
      qty: 3,
    },
    {
      date: "2025-04-10",
      symbol: "INFY",
      action: "BUY",
      qty: 10,
    },
    {
      date: "2025-08-20",
      symbol: "HDFCBANK",
      action: "SELL",
      qty: 5,
    },
  ];