import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const data = [
  { month: "Jan", revenue: 4000, users: 240 },
  { month: "Feb", revenue: 5200, users: 280 },
  { month: "Mar", revenue: 4800, users: 310 },
  { month: "Apr", revenue: 6100, users: 360 },
  { month: "May", revenue: 7200, users: 420 },
  { month: "Jun", revenue: 6800, users: 400 },
];

export default function Analytics() {
  return (
    <div>
      <h1 style={{ color: "#fff", fontSize: 28, marginBottom: 24 }}>Analytics</h1>
      <div style={{ background: "#111", borderRadius: 12, padding: 24, border: "1px solid #1f1f1f" }}>
        <h2 style={{ color: "#fff", fontSize: 18, marginBottom: 16 }}>Monthly Revenue & Users</h2>
        <ResponsiveContainer width="100%" height={360}>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#2a2a2a" />
            <XAxis dataKey="month" stroke="#888" />
            <YAxis stroke="#888" />
            <Tooltip contentStyle={{ background: "#1a1a1a", border: "1px solid #333", color: "#fff" }} />
            <Bar dataKey="revenue" fill="#3b82f6" radius={[6, 6, 0, 0]} />
            <Bar dataKey="users" fill="#4ade80" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
