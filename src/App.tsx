import { useEffect } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router";
import Nav from "./components/Nav";
import Snowfall from "./components/Snowfall";
import Home from "./pages/Home";
import Memories from "./pages/Memories";
import Moodboard from "./pages/Moodboard";
import Quiz from "./pages/Quiz";
import Letter from "./pages/Letter";
import Playlist from "./pages/Playlist";

function ScrollManager() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0 });
    document.querySelector<HTMLElement>("h1")?.focus({ preventScroll: true });
  }, [pathname]);

  return null;
}

export default function App() {
  const { pathname } = useLocation();

  return (
    <div className="min-h-screen bg-night font-sans text-cream">
      <Snowfall />
      <ScrollManager />
      <div className="relative z-40">
        <Nav />
      </div>
      <main className="relative z-10">
        <div key={pathname} className="page-in">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/memories" element={<Memories />} />
            <Route path="/moodboard" element={<Moodboard />} />
            <Route path="/fun-facts" element={<Quiz />} />
            <Route path="/letter" element={<Letter />} />
            <Route path="/playlist" element={<Playlist />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </main>
    </div>
  );
}
