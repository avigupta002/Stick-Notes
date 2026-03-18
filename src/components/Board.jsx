import { motion, AnimatePresence } from "framer-motion";
import { useNotes } from "../context/NotesContext";
import NoteCard from "./NoteCard";
import { useRef } from "react";

export default function Board() {
  const { notes } = useNotes();
    const boardRef = useRef(null)

  return (
    <div 
    ref={boardRef}
    className="relative" style={{ minHeight: "calc(100vh - 72px)" }}>
      {/* ── Notes ── */}
      <AnimatePresence>
        {notes.map((note) => (
          <NoteCard key={note.id} note={note} boardRef={boardRef}/>
        ))}
      </AnimatePresence>

      {/* ── Empty state ── */}
      <AnimatePresence>
        {notes.length === 0 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 flex flex-col items-center justify-center gap-4 pointer-events-none"
          >
            <span style={{ fontSize: "4rem" }}>📝</span>
            <p
              style={{
                fontFamily: "'Caveat', cursive",
                fontSize: "1.5rem",
                color: "rgba(255,255,255,0.3)",
              }}
            >
              Your board is empty — add a note!
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}