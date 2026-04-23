const sectionStyle = {
  background: "var(--panel)",
  border: "1px solid var(--border)",
  borderRadius: 12,
  padding: 20,
  marginBottom: 14,
};

const codeStyle = {
  background: "var(--panel-2)",
  padding: "2px 6px",
  borderRadius: 4,
  fontSize: 13,
  color: "var(--accent)",
  fontFamily: "Menlo, monospace",
};

export default function About() {
  return (
    <div>
      <h1 style={{ fontSize: 32, fontWeight: 800, color: "#fff", marginTop: 0 }}>
        Bu loyihada nima ishlatilgan?
      </h1>
      <p style={{ color: "var(--muted)", lineHeight: 1.7, marginBottom: 28 }}>
        Bu kichik loyiha React'ning to'rt asosiy ilg'or texnikasini kichik misollarda ko'rsatadi.
      </p>

      <section style={sectionStyle}>
        <h2 style={{ marginTop: 0, color: "var(--accent)" }}>1. Zustand — State Management</h2>
        <p style={{ color: "var(--muted)", lineHeight: 1.65 }}>
          Favoritlar global store'da saqlanadi. <code style={codeStyle}>persist</code> middleware orqali
          localStorage'ga yoziladi — sahifa yangilansa ham yo'qolmaydi.
        </p>
        <p style={{ fontSize: 13, color: "var(--muted)" }}>
          Fayl: <code style={codeStyle}>src/store/useFavoritesStore.js</code>
        </p>
      </section>

      <section style={sectionStyle}>
        <h2 style={{ marginTop: 0, color: "var(--accent)" }}>2. TanStack Query — API Fetching</h2>
        <p style={{ color: "var(--muted)", lineHeight: 1.65 }}>
          <code style={codeStyle}>useQuery</code> orqali postlar olamiz. Cache, loading, error
          holatlari avtomatik. Detail sahifada parallel + dependent so'rovlar ishlaydi.
        </p>
        <p style={{ fontSize: 13, color: "var(--muted)" }}>
          API: <code style={codeStyle}>jsonplaceholder.typicode.com</code>
        </p>
      </section>

      <section style={sectionStyle}>
        <h2 style={{ marginTop: 0, color: "var(--accent)" }}>3. React Router — Routing</h2>
        <p style={{ color: "var(--muted)", lineHeight: 1.65 }}>
          To'rt yo'l: <code style={codeStyle}>/</code>, <code style={codeStyle}>/posts/:id</code>,{" "}
          <code style={codeStyle}>/favorites</code>, <code style={codeStyle}>/about</code>.
          Dynamic param, NavLink, useNavigate — hammasi ishlatilgan.
        </p>
      </section>

      <section style={sectionStyle}>
        <h2 style={{ marginTop: 0, color: "var(--accent)" }}>4. Performance Optimization</h2>
        <ul style={{ color: "var(--muted)", lineHeight: 1.8, paddingLeft: 20 }}>
          <li><code style={codeStyle}>React.lazy</code> + <code style={codeStyle}>Suspense</code> — sahifalarni alohida bundle</li>
          <li><code style={codeStyle}>React.memo</code> — PostCard befoyda render qilinmaydi</li>
          <li><code style={codeStyle}>useMemo</code> — filter natijasi cache</li>
          <li><code style={codeStyle}>useDeferredValue</code> — qidiruv input yengilroq</li>
          <li>Selektiv Zustand subscribe — kerak bo'lgan state'gagina ulanish</li>
        </ul>
      </section>

      <p style={{ color: "var(--muted)", fontSize: 13, marginTop: 24, textAlign: "center" }}>
        Vercel'ga deploy qilish uchun: <code style={codeStyle}>npm run build</code> → <code style={codeStyle}>dist/</code> papkasini yuklang
      </p>
    </div>
  );
}
