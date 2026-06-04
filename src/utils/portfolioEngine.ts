import type {
  PriceMap,
  PortfolioPoint,
  Transaction,
} from "../types";

export type Position = {
  symbol: string;
  qty: number;
  investedAmount: number;
};

export type PortfolioSummary = {
  currentValue: number;
  investedAmount: number;
  pnl: number;
  returnPct: number;
};

function getPriceForDate(
  symbol: string,
  date: string,
  prices: PriceMap
): number | undefined {
  return prices[symbol]?.[date];
}

export function buildPortfolioSeries(
  transactions: Transaction[],
  prices: PriceMap
): {
  series: PortfolioPoint[];
  positions: Position[];
  summary: PortfolioSummary;
} {
  const positions: Record<
    string,
    {
      qty: number;
      investedAmount: number;
    }
  > = {};

  const txMap: Record<string, Transaction[]> = {};

  transactions.forEach((tx) => {
    if (!txMap[tx.date]) {
      txMap[tx.date] = [];
    }

    txMap[tx.date].push(tx);
  });

  const firstSymbol = Object.keys(prices)[0];

  const allTradingDates =
    Object.keys(prices[firstSymbol]);

  const series: PortfolioPoint[] = [];

  allTradingDates.forEach((date) => {
    const dayTransactions =
      txMap[date] ?? [];

    for (const tx of dayTransactions) {
      const closePrice = getPriceForDate(
        tx.symbol,
        tx.date,
        prices
      );

      if (!closePrice) {
        throw new Error(
          `No market price available for ${tx.symbol} on ${tx.date}`
        );
      }

      if (!positions[tx.symbol]) {
        positions[tx.symbol] = {
          qty: 0,
          investedAmount: 0,
        };
      }

      const position =
        positions[tx.symbol];

      if (tx.action === "BUY") {
        position.qty += tx.qty;

        position.investedAmount +=
          tx.qty * closePrice;
      }

      if (tx.action === "SELL") {
        if (position.qty < tx.qty) {
          throw new Error(
            `Short selling not allowed.
             Trying to sell ${tx.qty}
             ${tx.symbol}
             but only ${position.qty}
             available`
          );
        }

        const avgCost =
          position.investedAmount /
          position.qty;

        position.qty -= tx.qty;

        position.investedAmount -=
          avgCost * tx.qty;
      }
    }

    let portfolioValue = 0;

    Object.entries(positions).forEach(
      ([symbol, position]) => {
        if (position.qty === 0) return;

        const closePrice =
          getPriceForDate(
            symbol,
            date,
            prices
          );

        if (!closePrice) return;

        portfolioValue +=
          position.qty * closePrice;
      }
    );

    series.push({
      date,
      value: Number(
        portfolioValue.toFixed(2)
      ),
    });
  });

  let currentValue = 0;
  let investedAmount = 0;

  const latestDate =
    allTradingDates[
      allTradingDates.length - 1
    ];

  Object.entries(positions).forEach(
    ([symbol, position]) => {
      if (position.qty === 0) return;

      const latestPrice =
        prices[symbol]?.[latestDate];

      if (!latestPrice) return;

      currentValue +=
        latestPrice * position.qty;

      investedAmount +=
        position.investedAmount;
    }
  );

  const pnl =
    currentValue - investedAmount;

  const returnPct =
    investedAmount === 0
      ? 0
      : (pnl / investedAmount) * 100;

  return {
    series,
    positions: Object.entries(
      positions
    )
      .filter(
        ([_, position]) =>
          position.qty > 0
      )
      .map(([symbol, position]) => ({
        symbol,
        qty: position.qty,
        investedAmount:
          position.investedAmount,
      })),
    summary: {
      currentValue,
      investedAmount,
      pnl,
      returnPct,
    },
  };
}