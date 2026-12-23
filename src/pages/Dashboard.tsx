import { StatCard } from "../components/StatCard";

export default function Dashboard() {
  return (
    <div style={{ padding: 24, background: "#0a0a0a", minHeight: "100vh", fontFamily: "system-ui" }}>
      <h1 style={{ color: "#fff", fontSize: 28, marginBottom: 24 }}>Dashboard</h1>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 16 }}>
        <StatCard label="Revenue" value="$45,231" change="+12.5%" />
        <StatCard label="Users" value="1,234" change="+8.2%" />
        <StatCard label="Orders" value="234" change="-2.1%" />
        <StatCard label="Churn" value="2.1%" change="-0.5%" />
      </div>
      <div style={{ marginTop: 32 }}>
        <h2 style={{ color: "#fff", fontSize: 20 }}>Recent Activity</h2>
        <div style={{ color: "#888", marginTop: 12 }}>No recent activity.</div>
      </div>
    </div>
  );
}
