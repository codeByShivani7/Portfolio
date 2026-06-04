type Props = {
  currentValue: number;
  investedAmount: number;
  pnl: number;
  returnPct: number;
};

export default function PortfolioSummary({
  currentValue,
  investedAmount,
  pnl,
  returnPct,
}: Props) {
  return (
    <div
      style={{
        display: "flex",
        gap: "30px",
        marginBottom: "20px",
      }}
    >
      <div>
        <h4>Current Value</h4>
        <p>
          ₹
          {currentValue.toFixed(2)}
        </p>
      </div>

      <div>
        <h4>Invested</h4>
        <p>
          ₹
          {investedAmount.toFixed(
            2
          )}
        </p>
      </div>

      <div>
        <h4>P&L</h4>
        <p>₹{pnl.toFixed(2)}</p>
      </div>

      <div>
        <h4>Return %</h4>
        <p>
          {returnPct.toFixed(2)}%
        </p>
      </div>
    </div>
  );
}