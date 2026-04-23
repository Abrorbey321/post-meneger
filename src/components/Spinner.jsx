export default function Spinner({ label = "Yuklanmoqda..." }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", padding: 60, gap: 14 }}>
      <div
        style={{
          width: 36,
          height: 36,
          border: "3px solid var(--border)",
          borderTopColor: "var(--accent)",
          borderRadius: "50%",
          animation: "spin 0.8s linear infinite",
        }}
      />
      <span style={{ color: "var(--muted)", fontSize: 13 }}>{label}</span>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}
