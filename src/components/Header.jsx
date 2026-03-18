import { motion } from "framer-motion";
import { useNotes } from "../context/NotesContext";

export default function Header() {
  const { notes, addNote } = useNotes();

  return (
    <motion.header
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
      className="relative z-50 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-0 px-4 sm:px-6 lg:px-8 py-3 sm:py-4"
      style={{
        background: "rgba(15,12,41,0.7)",
        backdropFilter: "blur(16px)",
        borderBottom: "1px solid rgba(255,255,255,0.06)",
      }}
    >
      {/* ── Logo ── */}
      <div className="flex items-center gap-2 sm:gap-3">
        <span className="text-xl sm:text-2xl">📌</span>

        <h1
          className="text-lg sm:text-xl lg:text-2xl font-extrabold"
          style={{
            fontFamily: "'Syne', sans-serif",
            color: "#FEF08A",
            letterSpacing: "-0.5px",
            textShadow: "0 0 24px rgba(254,240,138,0.35)",
          }}
        >
          Sticky<span style={{ color: "#f472b6" }}>Notes</span>
        </h1>

        {/* Note count */}
        <span
          className="ml-1 px-2 py-0.5 rounded-full text-[10px] sm:text-xs font-semibold"
          style={{
            background: "rgba(244,114,182,0.15)",
            color: "#f9a8d4",
            border: "1px solid rgba(244,114,182,0.25)",
            fontFamily: "DM Sans, sans-serif",
          }}
        >
          {notes.length} {notes.length === 1 ? "note" : "notes"}
        </span>
      </div>

      {/* ── Add Button ── */}
      <motion.button
        whileHover={{ scale: 1.05, y: -1 }}
        whileTap={{ scale: 0.97 }}
        onClick={addNote}
        className="flex items-center justify-center gap-2 px-3 sm:px-4 lg:px-5 py-2 sm:py-2.5 rounded-full font-semibold text-xs sm:text-sm text-white w-full sm:w-auto"
        style={{
          background: "linear-gradient(135deg, #e94560 0%, #f472b6 100%)",
          boxShadow: "0 4px 20px rgba(233,69,96,0.4)",
          fontFamily: "DM Sans, sans-serif",
        }}
      >
        {/* Icon */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-4 h-4"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 4v16m8-8H4" />
        </svg>

        {/* Hide text on very small screens */}
        <span className="hidden xs:inline sm:inline">
          New Note
        </span>
      </motion.button>
    </motion.header>
  );
}