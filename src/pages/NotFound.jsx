import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div style={{ textAlign: "center", padding: 80 }}>
      <h1 style={{ fontSize: 64, margin: 0, color: "var(--accent)" }}>404</h1>
      <p style={{ color: "var(--muted)", fontSize: 16 }}>Sahifa topilmadi</p>
      <Link to="/" style={{ marginTop: 12, display: "inline-block" }}>← Bosh sahifaga</Link>
    </div>
  );
}
