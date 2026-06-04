type Props = {
  holdings: {
    symbol: string;
    qty: number;
    investedAmount: number;
  }[];
};

export default function HoldingsTable({
  holdings,
}: Props) {
  if (!holdings?.length) {
    return <div>No holdings</div>;
  }

  return (
    <div
    style={{
      width: "100%",
      overflowX: "auto",
    }}
  >
<table
  style={{
    width: "100%",
    borderCollapse: "separate",
    borderSpacing: "0 0", // row gap, column gap
  }}
>
      <thead>
        <tr>
          <th>Symbol</th>
          <th>Quantity</th>
          <th>Invested Amount</th>
        </tr>
      </thead>

      <tbody>
        {holdings.map((h) => (
          <tr key={h.symbol}>
            <td>{h.symbol}</td>

            <td>{h.qty}</td>

            <td>
              ₹
              {h.investedAmount.toFixed(
                2
              )}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
    </div>
  );
}