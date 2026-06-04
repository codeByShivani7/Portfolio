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

function getTicks(
  data: DataPoint[],
  range: string
) {
  if (!data.length) {
    return [];
  }

  const stepMap: Record<
    string,
    number
  > = {
    "7D": 1,
    "1M": 5,
    "3M": 21,
    "6M": 21,
    "1Y": 42,
    MAX: 126,
  };

  const step =
    stepMap[range] ?? 21;

  const ticks: string[] = [];

  for (
    let i = 0;
    i < data.length;
    i += step
  ) {
    ticks.push(data[i].date);
  }

  const lastDate =
    data[data.length - 1]?.date;

  if (
    lastDate &&
    ticks[ticks.length - 1] !==
      lastDate
  ) {
    ticks.push(lastDate);
  }

  return ticks;
}

export default function PortfolioChart({
  data,
  range,
  investedAmount,
}: Props) {
  const ticks = getTicks(
    data,
    range
  );

  const tickFormatter = (
    value: string
  ) => {
    const date =
      new Date(value);

    switch (range) {
      case "7D":
        return format(
          date,
          "dd MMM"
        );

      case "1M":
        return format(
          date,
          "dd MMM"
        );

      case "3M":
        return format(
          date,
          "MMM"
        );

      case "6M":
        return format(
          date,
          "MMM yy"
        );

      case "1Y":
        return format(
          date,
          "MMM yy"
        );

      case "MAX":
        return format(
          date,
          "MMM yy"
        );

      default:
        return format(
          date,
          "dd MMM"
        );
    }
  };

  return (
    <div
      style={{
        width: "100%",
        height: "400px",
      }}
    >
      <ResponsiveContainer
        width="100%"
        height="100%"
      >
        <LineChart
          data={data}
          margin={{
            top: 20,
            right: 10,
            left: 10,
            bottom: 20,
          }}
        >
          <XAxis
            dataKey="date"
            ticks={ticks}
            tickFormatter={
              tickFormatter
            }
            tickLine={false}
            axisLine={{
              stroke: "#d1d5db",
              strokeWidth: 1,
            }}
            padding={{
              left: 10,
              right: 10,
            }}
            tick={{
              fill: "#6b7280",
              fontSize: 12,
            }}
          />

          <YAxis
            width={70}
            tickLine={false}
            axisLine={false}
            tick={{
              fill: "#6b7280",
              fontSize: 12,
            }}
            tickFormatter={(
              value
            ) =>
              `₹${(
                value / 1000
              ).toFixed(0)}k`
            }
          />

          <Tooltip
            content={
              <CustomTooltip
                investedAmount={
                  investedAmount
                }
              />
            }
          />

          <Line
            type="monotone"
            dataKey="value"
            stroke="#2563eb"
            strokeWidth={4}
            dot={false}
            activeDot={{
              r: 7,
            }}
            isAnimationActive
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}