import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";

import { format } from "date-fns";
import CustomTooltip from "./CustomTooltip";

type DataPoint = {
  date: string;
  value: number;
};

type Props = {
  data: DataPoint[];
  range: string;
  investedAmount: number;
};

export default function PortfolioChart({
  data,
  range,
  investedAmount,
}: Props) {
  // ✅ Normalize + sort
  const normalizedData = data
    .map((d) => ({
      ...d,
      date: new Date(d.date).getTime(),
    }))
    .sort((a, b) => a.date - b.date);

  // ✅ Range-based tick control (BEST UX)
  const tickCountMap: Record<string, number> = {
    "7D": 4,
    "1M": 5,
    "3M": 5,
    "6M": 6,
    "1Y": 6,
    "MAX": 7,
  };

  const maxTicks = tickCountMap[range] ?? 5;

  // ✅ Reduce tick count intelligently
  const ticks =
    normalizedData.length <= maxTicks
      ? normalizedData.map((d) => d.date)
      : normalizedData
          .filter((_, i) => {
            return i % Math.ceil(normalizedData.length / maxTicks) === 0;
          })
          .map((d) => d.date);

  // ✅ Format axis labels
  const tickFormatter = (value: number) => {
    const date = new Date(value);

    switch (range) {
      case "7D":
      case "1M":
        return format(date, "dd MMM");

      case "3M":
        return format(date, "dd MMM");

      case "6M":
      case "1Y":
      case "MAX":
        return format(date, "MMM yy");

      default:
        return format(date, "dd MMM");
    }
  };

  return (
    <div
      style={{
        width: "100%",
        height: 320,
      }}
    >
      <ResponsiveContainer width="100%" height="100%">
        <LineChart
          data={normalizedData}
          margin={{
            top: 20,
            right: 15,
            left: 15,
            bottom: 20,
          }}
        >
          {/* X AXIS (CLEAN + CONTROLLED) */}
          <XAxis
            dataKey="date"
            type="number"
            scale="time"
            domain={["dataMin", "dataMax"]}
            ticks={ticks}
            tickFormatter={tickFormatter}
            tick={{
              fill: "#6b7280",
              fontSize: 12,
            }}
            axisLine={{ stroke: "#d1d5db" }}
            tickLine={false}
          />

          {/* Y AXIS */}
          <YAxis
            width={70}
            tickLine={false}
            axisLine={{ stroke: "#d1d5db" }}
            tick={{
              fill: "#6b7280",
              fontSize: 12,
            }}
            tickFormatter={(v) =>
              `₹${(v / 1000).toFixed(0)}k`
            }
          />

          {/* TOOLTIP */}
          <Tooltip
            content={
              <CustomTooltip
                investedAmount={investedAmount}
              />
            }
          />

          {/* LINE */}
          <Line
            type="monotone"
            dataKey="value"
            stroke="#2563eb"
            strokeWidth={3}
            dot={false}
            activeDot={{ r: 6 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}