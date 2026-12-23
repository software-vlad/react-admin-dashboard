import { Outlet, NavLink, Link } from "react-router-dom";

const navItems = [
  { to: "/", label: "Dashboard", icon: "📊" },
  { to: "/users", label: "Users", icon: "👥" },
  { to: "/analytics", label: "Analytics", icon: "📈" },
  { to: "/settings", label: "Settings", icon: "⚙️" },
];

export function Layout() {
  return (
    <div style={{ display: "flex", minHeight: "100vh", fontFamily: "system-ui", background: "#0a0a0a", color: "#fff" }}>
      <aside style={{ width: 220, background: "#111", borderRight: "1px solid #1f1f1f", padding: 20, display: "flex", flexDirection: "column" }}>
        <Link to="/" style={{ textDecoration: "none", color: "#fff", fontSize: 20, fontWeight: 700, marginBottom: 24 }}>
          ⚡ Admin
        </Link>
        <nav style={{ display: "flex", flexDirection: "column", gap: 4 }}>
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/"}
              style={({ isActive }) => ({
                display: "flex",
                alignItems: "center",
                gap: 10,
                padding: "10px 12px",
                borderRadius: 8,
                textDecoration: "none",
                color: isActive ? "#fff" : "#888",
                background: isActive ? "#1f1f1f" : "transparent",
                fontWeight: isActive ? 600 : 400,
              })}
            >
              <span>{item.icon}</span>
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>
        <div style={{ marginTop: "auto", color: "#555", fontSize: 12 }}>v1.0.0</div>
      </aside>
      <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
        <header style={{ height: 64, background: "#111", borderBottom: "1px solid #1f1f1f", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 24px" }}>
          <h2 style={{ margin: 0, fontSize: 18, fontWeight: 600 }}>React Admin Dashboard</h2>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <span style={{ color: "#888", fontSize: 14 }}>keith@orange</span>
            <div style={{ width: 32, height: 32, borderRadius: "50%", background: "#3b82f6" }} />
          </div>
        </header>
        <main style={{ flex: 1, padding: 24, overflow: "auto" }}>
          <Outlet />
        </main>
      </div>
    </div>
  );
}
