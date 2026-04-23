import { useMemo, useDeferredValue } from "react";
import { useQuery } from "@tanstack/react-query";
import { api } from "../lib/api.js";
import PostCard from "../components/PostCard.jsx";
import Spinner from "../components/Spinner.jsx";
import { useFilterStore } from "../store/useFavoritesStore.js";

export default function Home() {
  // TanStack Query — caching + loading + error states
  const { data: posts, isLoading, error } = useQuery({
    queryKey: ["posts"],
    queryFn: api.getPosts,
  });

  const search = useFilterStore((s) => s.search);
  const setSearch = useFilterStore((s) => s.setSearch);

  // useDeferredValue — qidiruv inputida yengillik (Performance)
  const deferredSearch = useDeferredValue(search);

  // useMemo — har render'da qayta filtrlamaydi
  const filtered = useMemo(() => {
    if (!posts) return [];
    const q = deferredSearch.trim().toLowerCase();
    if (!q) return posts;
    return posts.filter(
      (p) => p.title.toLowerCase().includes(q) || p.body.toLowerCase().includes(q)
    );
  }, [posts, deferredSearch]);

  return (
    <div>
      <header style={{ marginBottom: 24 }}>
        <h1 style={{ margin: 0, fontSize: 32, fontWeight: 800, color: "#fff" }}>
          Postlar ro'yxati
        </h1>
        <p style={{ color: "var(--muted)", marginTop: 6, fontSize: 14 }}>
          JSONPlaceholder API'dan TanStack Query orqali yuklanadi · cache 5 daqiqa
        </p>
      </header>

      <input
        type="search"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Postlardan qidirish..."
        style={{
          width: "100%",
          padding: "12px 16px",
          background: "var(--panel)",
          border: "1px solid var(--border)",
          borderRadius: 10,
          color: "var(--text)",
          fontSize: 14,
          marginBottom: 20,
          outline: "none",
        }}
      />

      {isLoading && <Spinner label="Postlar yuklanmoqda..." />}

      {error && (
        <div
          style={{
            padding: 16,
            background: "rgba(239,68,68,0.1)",
            border: "1px solid var(--danger)",
            color: "#fca5a5",
            borderRadius: 10,
          }}
        >
          Xatolik: {error.message}
        </div>
      )}

      {!isLoading && !error && (
        <>
          <div style={{ color: "var(--muted)", fontSize: 13, marginBottom: 14 }}>
            Topildi: <strong style={{ color: "#fff" }}>{filtered.length}</strong> ta post
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
              gap: 14,
            }}
          >
            {filtered.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
