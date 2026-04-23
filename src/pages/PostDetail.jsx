import { useParams, Link, useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { api } from "../lib/api.js";
import Spinner from "../components/Spinner.jsx";
import { useFavoritesStore } from "../store/useFavoritesStore.js";

const card = {
  background: "var(--panel)",
  border: "1px solid var(--border)",
  borderRadius: 12,
  padding: 20,
};

export default function PostDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const postId = Number(id);

  const isFav = useFavoritesStore((s) => s.isFavorite(postId));
  const toggle = useFavoritesStore((s) => s.toggle);

  // Parallel queries — TanStack Query bir vaqtda 3 ta so'rov yuboradi
  const post = useQuery({ queryKey: ["post", postId], queryFn: () => api.getPost(postId) });
  const comments = useQuery({
    queryKey: ["post", postId, "comments"],
    queryFn: () => api.getComments(postId),
    enabled: !!postId,
  });
  const author = useQuery({
    queryKey: ["user", post.data?.userId],
    queryFn: () => api.getUser(post.data.userId),
    enabled: !!post.data?.userId, // dependent query
  });

  if (post.isLoading) return <Spinner />;
  if (post.error) return <p style={{ color: "var(--danger)" }}>Xatolik: {post.error.message}</p>;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
      <button
        onClick={() => navigate(-1)}
        style={{ color: "var(--muted)", fontSize: 13, alignSelf: "flex-start", padding: "6px 0" }}
      >
        ← Orqaga
      </button>

      <article style={card}>
        <div style={{ display: "flex", justifyContent: "space-between", gap: 12, alignItems: "flex-start" }}>
          <h1 style={{ margin: 0, fontSize: 26, color: "#fff", lineHeight: 1.3 }}>
            {post.data.title}
          </h1>
          <button
            onClick={() => toggle(post.data)}
            style={{
              padding: "8px 14px",
              background: isFav ? "var(--accent-2)" : "var(--panel-2)",
              color: isFav ? "#1a0a14" : "var(--text)",
              borderRadius: 8,
              fontSize: 13,
              fontWeight: 600,
              whiteSpace: "nowrap",
            }}
          >
            {isFav ? "★ Saqlangan" : "☆ Saqlash"}
          </button>
        </div>
        <p style={{ color: "var(--text)", lineHeight: 1.7, marginTop: 14 }}>{post.data.body}</p>

        <div style={{ marginTop: 16, paddingTop: 16, borderTop: "1px solid var(--border)", fontSize: 13, color: "var(--muted)" }}>
          {author.isLoading && "Muallif yuklanmoqda..."}
          {author.data && (
            <>
              Muallif: <strong style={{ color: "#fff" }}>{author.data.name}</strong> · {author.data.email}
            </>
          )}
        </div>
      </article>

      <section>
        <h2 style={{ fontSize: 18, color: "#fff", marginBottom: 10 }}>
          Izohlar {comments.data && `(${comments.data.length})`}
        </h2>
        {comments.isLoading ? (
          <Spinner label="Izohlar yuklanmoqda..." />
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {comments.data?.map((c) => (
              <div key={c.id} style={{ ...card, padding: 14 }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                  <strong style={{ color: "#fff", fontSize: 14 }}>{c.name}</strong>
                  <span style={{ color: "var(--muted)", fontSize: 12 }}>{c.email}</span>
                </div>
                <p style={{ margin: 0, fontSize: 13.5, color: "var(--muted)", lineHeight: 1.55 }}>{c.body}</p>
              </div>
            ))}
          </div>
        )}
      </section>

      <Link to="/" style={{ fontSize: 13 }}>← Barcha postlarga qaytish</Link>
    </div>
  );
}
