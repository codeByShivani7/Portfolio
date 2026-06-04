import { useMemo, useState } from "react";

import "./App.css";

import {
  prices,
  transactions,
} from "./data/mockData";

import { buildPortfolioSeries } from "./utils/portfolioEngine";

import PortfolioChart from "./components/PortfolioChart";
import PortfolioSummary from "./components/PortfolioSummary";
import HoldingsTable from "./components/HoldingsTable";
import RangeSelector from "./components/RangeSelector";

function App() {
  const [range, setRange] =
    useState("MAX");

  const {
    series,
    positions,
    summary,
  } = useMemo(
    () =>
      buildPortfolioSeries(
        transactions,
        prices
      ),
    []
  );

  const filteredSeries =
    useMemo(() => {
      const nonZeroSeries =
        series.filter(
          (point) =>
            point.value > 0
        );

      if (range === "MAX") {
        return nonZeroSeries;
      }

      const daysMap: Record<
        string,
        number
      > = {
        "7D": 7,
        "1M": 22,
        "3M": 66,
        "6M": 132,
        "1Y": 252,
      };

      return nonZeroSeries.slice(
        -daysMap[range]
      );
    }, [series, range]);

  return (
    <div
      style={{
        width: "100%",
        maxWidth: "1100px",
        margin: "0 auto",
        padding: "16px",
        boxSizing: "border-box",
      }}
    >
      <h1
        style={{
          marginBottom: "16px",
        }}
      >
        Portfolio Tracker
      </h1>

      <RangeSelector
        value={range}
        onChange={setRange}
      />

      <div
        style={{
          border:
            "1px solid #e5e7eb",
          borderRadius: "8px",
          padding: "16px",
          marginBottom: "20px",
        }}
      >
        <PortfolioSummary
          currentValue={
            summary.currentValue
          }
          investedAmount={
            summary.investedAmount
          }
          pnl={summary.pnl}
          returnPct={
            summary.returnPct
          }
        />
      </div>

      <div
        style={{
          border:
            "1px solid #e5e7eb",
          borderRadius: "8px",
          padding: "16px",
          marginBottom: "24px",
        }}
      >
        <h2
          style={{
            marginTop: 0,
            marginBottom: "12px",
          }}
        >
          Portfolio Trend
        </h2>

        <PortfolioChart
          data={filteredSeries}
          range={range}
          investedAmount={
            summary.investedAmount
          }
        />
      </div>

      <div
        style={{
          border:
            "1px solid #e5e7eb",
          borderRadius: "8px",
          padding: "16px",
        }}
      >
        <h2
          style={{
            marginTop: 0,
            marginBottom: "12px",
          }}
        >
          Current Holdings
        </h2>

        <HoldingsTable
          holdings={positions}
        />
      </div>
    </div>
  );
}

export default App;