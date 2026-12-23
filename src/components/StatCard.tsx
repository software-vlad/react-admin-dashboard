type Props = { label: string; value: string; change?: string };

export function StatCard({ label, value, change }: Props) {
  return (
    <div style={{ background: "#1a1a1a", borderRadius: 12, padding: 20, color: "#fff" }}>
      <div style={{ fontSize: 14, color: "#888" }}>{label}</div>
      <div style={{ fontSize: 28, fontWeight: "700", marginTop: 8 }}>{value}</div>
      {change && (
        <div style={{ fontSize: 14, marginTop: 8, color: change.startsWith("-") ? "#f87171" : "#4ade80" }}>
          {change}
        </div>
      )}
    </div>
  );
}
