import { NavLink } from "react-router-dom";
import { useFavoritesStore } from "../store/useFavoritesStore.js";

const linkStyle = ({ isActive }) => ({
  padding: "8px 14px",
  borderRadius: 8,
  color: isActive ? "#fff" : "var(--muted)",
  background: isActive ? "var(--panel-2)" : "transparent",
  fontWeight: 500,
  fontSize: 14,
  textDecoration: "none",
  transition: "all 0.15s",
});

export default function Navbar() {
  const count = useFavoritesStore((s) => s.favorites.length);

  return (
    <header
      style={{
        borderBottom: "1px solid var(--border)",
        background: "rgba(15, 23, 42, 0.85)",
        backdropFilter: "blur(8px)",
        position: "sticky",
        top: 0,
        zIndex: 10,
      }}
    >
      <nav
        style={{
          maxWidth: 1100,
          margin: "0 auto",
          padding: "14px 24px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 16,
        }}
      >
        <NavLink to="/" style={{ fontWeight: 800, fontSize: 18, color: "#fff", textDecoration: "none" }}>
          <span style={{ color: "var(--accent)" }}>Posts</span>Manager
        </NavLink>
        <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
          <NavLink to="/" end style={linkStyle}>Home</NavLink>
          <NavLink to="/favorites" style={linkStyle}>
            Favorites
            {count > 0 && (
              <span
                style={{
                  marginLeft: 6,
                  background: "var(--accent-2)",
                  color: "#1a0a14",
                  padding: "1px 7px",
                  borderRadius: 999,
                  fontSize: 11,
                  fontWeight: 700,
                }}
              >
                {count}
              </span>
            )}
          </NavLink>
          <NavLink to="/about" style={linkStyle}>About</NavLink>
        </div>
      </nav>
    </header>
  );
}
