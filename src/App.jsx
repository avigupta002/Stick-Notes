import { NotesProvider } from "./context/NotesContext";
import Header from "./components/Header";
import Board from "./components/Board";

export default function App() {
  return (
    <NotesProvider>
      {/* ── Global fonts ── */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Caveat:wght@400;600;700&family=DM+Sans:wght@300;400;500;600&family=Syne:wght@700;800&display=swap');
        *, *::before, *::after { box-sizing: border-box; }
        body { margin: 0; }
        textarea::placeholder { opacity: 0.45; }
      `}</style>

      <div
        className="relative w-full overflow-hidden"
        style={{
          minHeight: "100vh",
          background: "linear-gradient(135deg, #0f0c29 0%, #1a1a3e 50%, #24243e 100%)",
          fontFamily: "'DM Sans', sans-serif",
        }}
      >
        {/* Subtle grid */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)
            `,
            backgroundSize: "44px 44px",
          }}
        />

        {/* Ambient glow blobs */}
        <div
          className="absolute top-20 left-20 w-96 h-96 rounded-full pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(99,102,241,0.12) 0%, transparent 70%)" }}
        />
        <div
          className="absolute bottom-10 right-10 w-80 h-80 rounded-full pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(236,72,153,0.1) 0%, transparent 70%)" }}
        />

        {/* ── Layout ── */}
        <Header />
        <Board />
      </div>
    </NotesProvider>
  );
}