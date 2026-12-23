type Column<T> = { key: keyof T & string; header: string };
type Props<T> = { columns: Column<T>[]; data: T[] };

export function Table<T extends object>({ columns, data }: Props<T>) {
  return (
    <div style={{ overflowX: "auto", borderRadius: 12, border: "1px solid #1f1f1f" }}>
      <table style={{ width: "100%", borderCollapse: "collapse", background: "#111", color: "#fff" }}>
        <thead>
          <tr style={{ background: "#1a1a1a" }}>
            {columns.map((c) => (
              <th key={c.key} style={{ textAlign: "left", padding: "12px 16px", fontSize: 13, color: "#888", fontWeight: 600, textTransform: "uppercase", letterSpacing: 0.5 }}>
                {c.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, i) => (
            <tr key={i} style={{ borderTop: "1px solid #1f1f1f" }}>
              {columns.map((c) => (
                <td key={c.key} style={{ padding: "12px 16px", fontSize: 14 }}>
                  {String(row[c.key])}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
