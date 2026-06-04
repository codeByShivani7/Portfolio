type Props = {
  value: string;
  onChange: (value: string) => void;
};

const ranges = [
  "7D",
  "1M",
  "3M",
  "6M",
  "1Y",
  "MAX",
];

export default function RangeSelector({
  value,
  onChange,
}: Props) {
  return (
    <div
      style={{
        display: "flex",
        gap: 8,
        flexWrap: "wrap",
        marginBottom: 20,
      }}
    >
      {ranges.map((range) => {
        const selected =
          value === range;

        return (
          <button
            key={range}
            onClick={() =>
              onChange(range)
            }
            style={{
              padding:
                "8px 14px",
              borderRadius:
                "999px",
              cursor: "pointer",

              background:
                selected
                  ? "#2563eb"
                  : "transparent",

              color:
                selected
                  ? "#ffffff"
                  : "inherit",

              border: selected
                ? "1px solid #2563eb"
                : "1px solid #6b7280",

              transition:
                "all .2s ease",
            }}
          >
            {range}
          </button>
        );
      })}
    </div>
  );
}