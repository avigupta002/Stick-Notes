import { createContext, useContext, useState, useCallback, useEffect } from "react";

// ─── Constants ────────────────────────────────────────────────────────────────
export const NOTE_COLORS = [
  { id: "yellow",   bg: "#FEF08A", text: "#713f12", border: "#FDE047" },
  { id: "rose",     bg: "#FDA4AF", text: "#881337", border: "#FB7185" },
  { id: "sky",      bg: "#BAE6FD", text: "#0c4a6e", border: "#7DD3FC" },
  { id: "mint",     bg: "#A7F3D0", text: "#064e3b", border: "#6EE7B7" },
  { id: "peach",    bg: "#FED7AA", text: "#7c2d12", border: "#FDBA74" },
  { id: "lavender", bg: "#DDD6FE", text: "#3b0764", border: "#C4B5FD" },
];

const INITIAL_NOTES = [
  {
    id: 1,
    body: "Welcome to Sticky Notes! 🎉\n\nDrag me anywhere on the board.",
    color: NOTE_COLORS[0],
    position: { x: 80, y: 90 },
    image: null,
    zIndex: 1,
  },
  {
    id: 2,
    body: "Click the 📷 icon to attach an image to your note!",
    color: NOTE_COLORS[2],
    position: { x: 420, y: 140 },
    image: null,
    zIndex: 2,
  },
  {
    id: 3,
    body: "Use the palette to change colors ✨",
    color: NOTE_COLORS[4],
    position: { x: 760, y: 80 },
    image: null,
    zIndex: 3,
  },
];

// ─── Context ──────────────────────────────────────────────────────────────────
const NotesContext = createContext(null);

// ─── Provider ─────────────────────────────────────────────────────────────────
export function NotesProvider({ children }) {
  const [notes, setNotes] = useState(() => {
    try {
      const saved = localStorage.getItem("stickyNotes_v3");
      return saved ? JSON.parse(saved) : INITIAL_NOTES;
    } catch {
      return INITIAL_NOTES;
    }
  });

  const [maxZ, setMaxZ] = useState(10);

  // Persist to localStorage on every change
  useEffect(() => {
    localStorage.setItem("stickyNotes_v3", JSON.stringify(notes));
  }, [notes]);

  const addNote = useCallback(() => {
    const color = NOTE_COLORS[Math.floor(Math.random() * NOTE_COLORS.length)];
    setMaxZ((z) => {
      const newZ = z + 1;
      setNotes((prev) => [
        ...prev,
        {
          id: Date.now(),
          body: "",
          color,
          position: { x: 80 + Math.random() * 320, y: 80 + Math.random() * 200 },
          image: null,
          zIndex: newZ,
        },
      ]);
      return newZ;
    });
  }, []);

  const updateNote = useCallback((id, changes) => {
    setNotes((prev) =>
      prev.map((n) => (n.id === id ? { ...n, ...changes } : n))
    );
  }, []);

  const deleteNote = useCallback((id) => {
    setNotes((prev) => prev.filter((n) => n.id !== id));
  }, []);

  const focusNote = useCallback((id) => {
    setMaxZ((z) => {
      const newZ = z + 1;
      setNotes((prev) =>
        prev.map((n) => (n.id === id ? { ...n, zIndex: newZ } : n))
      );
      return newZ;
    });
  }, []);

  return (
    <NotesContext.Provider value={{ notes, maxZ, addNote, updateNote, deleteNote, focusNote }}>
      {children}
    </NotesContext.Provider>
  );
}

// ─── Hook ─────────────────────────────────────────────────────────────────────
export function useNotes() {
  const ctx = useContext(NotesContext);
  if (!ctx) throw new Error("useNotes must be used inside <NotesProvider>");
  return ctx;
}