import { StatCard } from "../components/StatCard";
import { Table } from "../components/Table";

const users = [
  { id: 1, name: "Alice Johnson", email: "alice@example.com", role: "Admin", status: "Active" },
  { id: 2, name: "Bob Smith", email: "bob@example.com", role: "Editor", status: "Active" },
  { id: 3, name: "Carol White", email: "carol@example.com", role: "Viewer", status: "Inactive" },
  { id: 4, name: "David Lee", email: "david@example.com", role: "Editor", status: "Active" },
];

export default function Users() {
  return (
    <div>
      <h1 style={{ color: "#fff", fontSize: 28, marginBottom: 24 }}>Users</h1>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 16, marginBottom: 32 }}>
        <StatCard label="Total Users" value="1,234" change="+8.2%" />
        <StatCard label="Active" value="1,102" change="+3.1%" />
        <StatCard label="Admins" value="12" change="+1" />
      </div>
      <Table
        columns={[
          { key: "id", header: "ID" },
          { key: "name", header: "Name" },
          { key: "email", header: "Email" },
          { key: "role", header: "Role" },
          { key: "status", header: "Status" },
        ]}
        data={users}
      />
    </div>
  );
}
