import { Link } from "react-router-dom";
import { useFavoritesStore } from "../store/useFavoritesStore.js";
import PostCard from "../components/PostCard.jsx";

export default function Favorites() {
  const favorites = useFavoritesStore((s) => s.favorites);
  const clear = useFavoritesStore((s) => s.clear);

  return (
    <div>
      <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
        <div>
          <h1 style={{ margin: 0, fontSize: 32, fontWeight: 800, color: "#fff" }}>Favoritlar</h1>
          <p style={{ color: "var(--muted)", marginTop: 6, fontSize: 14 }}>
            Zustand orqali boshqariladi · localStorage'da saqlanadi
          </p>
        </div>
        {favorites.length > 0 && (
          <button
            onClick={clear}
            style={{
              padding: "8px 14px",
              background: "transparent",
              border: "1px solid var(--danger)",
              color: "#fca5a5",
              borderRadius: 8,
              fontSize: 13,
            }}
          >
            Hammasini tozalash
          </button>
        )}
      </header>

      {favorites.length === 0 ? (
        <div
          style={{
            background: "var(--panel)",
            border: "1px dashed var(--border)",
            borderRadius: 12,
            padding: 48,
            textAlign: "center",
            color: "var(--muted)",
          }}
        >
          <p style={{ fontSize: 16, marginBottom: 8, color: "#fff" }}>Hali hech narsa saqlanmagan</p>
          <p style={{ fontSize: 13, margin: 0 }}>
            <Link to="/">Postlar ro'yxatiga</Link> o'ting va ★ tugmasini bosing
          </p>
        </div>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
            gap: 14,
          }}
        >
          {favorites.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      )}
    </div>
  );
}
