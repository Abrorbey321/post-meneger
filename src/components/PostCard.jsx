import { memo } from "react";
import { Link } from "react-router-dom";
import { useFavoritesStore } from "../store/useFavoritesStore.js";

// React.memo — props o'zgarmasa qayta render qilinmaydi (Performance)
function PostCard({ post }) {
  const isFav = useFavoritesStore((s) => s.isFavorite(post.id));
  const toggle = useFavoritesStore((s) => s.toggle);

  return (
    <article
      style={{
        background: "var(--panel)",
        border: "1px solid var(--border)",
        borderRadius: 12,
        padding: 18,
        display: "flex",
        flexDirection: "column",
        gap: 10,
        transition: "border-color 0.15s, transform 0.15s",
      }}
      onMouseEnter={(e) => (e.currentTarget.style.borderColor = "var(--accent)")}
      onMouseLeave={(e) => (e.currentTarget.style.borderColor = "var(--border)")}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 10 }}>
        <Link
          to={`/posts/${post.id}`}
          style={{ color: "#fff", textDecoration: "none", fontWeight: 600, fontSize: 16, lineHeight: 1.35 }}
        >
          {post.title}
        </Link>
        <button
          onClick={() => toggle(post)}
          aria-label="Toggle favorite"
          style={{
            fontSize: 20,
            color: isFav ? "var(--accent-2)" : "var(--muted)",
            padding: 0,
            lineHeight: 1,
          }}
        >
          {isFav ? "★" : "☆"}
        </button>
      </div>
      <p style={{ color: "var(--muted)", fontSize: 13.5, margin: 0, lineHeight: 1.55 }}>
        {post.body.slice(0, 110)}{post.body.length > 110 ? "..." : ""}
      </p>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 4 }}>
        <span style={{ fontSize: 11, color: "var(--muted)" }}>User #{post.userId} · Post #{post.id}</span>
        <Link to={`/posts/${post.id}`} style={{ fontSize: 12, fontWeight: 500 }}>
          Batafsil →
        </Link>
      </div>
    </article>
  );
}

export default memo(PostCard);
