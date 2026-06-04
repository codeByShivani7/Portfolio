import { format } from "date-fns";

type Props = {
  active?: boolean;
  payload?: any[];
  label?: string;
  investedAmount: number;
};

export default function CustomTooltip({
  active,
  payload,
  label,
  investedAmount,
}: Props) {
  if (
    !active ||
    !payload ||
    !payload.length
  ) {
    return null;
  }

  const value =
    payload[0]?.value ?? 0;

  const pnl =
    value - investedAmount;

  const pnlPercent =
    investedAmount === 0
      ? 0
      : (pnl / investedAmount) * 100;

  const pnlColor =
    pnl >= 0
      ? "#16a34a"
      : "#dc2626";

  return (
    <div
      style={{
        background: "#fff",
        padding: 14,
        borderRadius: 10,
        boxShadow:
          "0 8px 24px rgba(0,0,0,0.15)",
      }}
    >
      <div
        style={{
          color: "#6b7280",
          fontWeight: 600,
          marginBottom: 8,
        }}
      >
        {format(
          new Date(label!),
          "dd MMM, yyyy"
        )}
      </div>

      <div
        style={{
          color: "#6b7280",
        }}
      >
        Portfolio Value
      </div>

      <div
        style={{
          color: "#111827",
          fontWeight: 700,
          fontSize: 18,
        }}
      >
        ₹
        {value.toLocaleString(
          "en-IN"
        )}
      </div>

      <div
        style={{
          marginTop: 8,
          color: pnlColor,
          fontWeight: 700,
        }}
      >
        P&L: ₹
        {Math.abs(
          pnl
        ).toLocaleString("en-IN")}
        {" "}
        (
        {pnlPercent.toFixed(2)}
        %)
      </div>
    </div>
  );
}