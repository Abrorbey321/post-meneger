import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import Navbar from "./components/Navbar.jsx";
import Spinner from "./components/Spinner.jsx";

// Performance: lazy-load route components — code-splitting
const Home = lazy(() => import("./pages/Home.jsx"));
const PostDetail = lazy(() => import("./pages/PostDetail.jsx"));
const Favorites = lazy(() => import("./pages/Favorites.jsx"));
const About = lazy(() => import("./pages/About.jsx"));
const NotFound = lazy(() => import("./pages/NotFound.jsx"));

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 daqiqa cache
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
});

const basename = import.meta.env.BASE_URL.replace(/\/$/, "");

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter basename={basename}>
        <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
          <Navbar />
          <main style={{ flex: 1, padding: "32px 24px", maxWidth: 1100, margin: "0 auto", width: "100%" }}>
            <Suspense fallback={<Spinner />}>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/posts/:id" element={<PostDetail />} />
                <Route path="/favorites" element={<Favorites />} />
                <Route path="/about" element={<About />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Suspense>
          </main>
          <footer style={{ textAlign: "center", padding: "24px", color: "var(--muted)", fontSize: 13 }}>
            React Advanced — TanStack Query · Zustand · Router · Performance
          </footer>
        </div>
      </BrowserRouter>
    </QueryClientProvider>
  );
}
