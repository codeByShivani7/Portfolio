export type Transaction = {
  date: string;
  symbol: string;
  action: "BUY" | "SELL";
  qty: number;
};

export type PriceMap = Record<
  string,
  Record<string, number>
>;

export type PortfolioPoint = {
  date: string;
  value: number;
};