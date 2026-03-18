import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { useNotes } from "../context/NotesContext";
import ColorPalette from "./ColorPalette";
import ImageArea from "./ImageArea";
import {
  MdDeleteForever,
  MdCloudUpload,
  MdOutlineColorLens,
} from "react-icons/md";

export default function NoteCard({ note, boardRef }) {
  const { updateNote, deleteNote, focusNote } = useNotes();
  const [showPalette, setShowPalette] = useState(false);
  const fileInputRef = useRef(null);
  const textareaRef = useRef(null);

  const handleTextChange = (e) => {
    e.target.style.height = "auto";
    e.target.style.height = e.target.scrollHeight + "px";
    updateNote(note.id, { body: e.target.value });
  };

  const handleColorSelect = (color) => {
    updateNote(note.id, { color });
    setShowPalette(false);
  };

  const handleDragEnd = (_, info) => {
    updateNote(note.id, {
      position: {
        x: note.position.x + info.offset.x,
        y: note.position.y + info.offset.y,
      },
    });
  };

  return (
    <motion.div
      drag
      dragConstraints={boardRef} // ✅ keeps inside screen
      dragMomentum={false}
      dragElastic={0}
      initial={{ scale: 0.5, opacity: 0, rotate: -8 }}
      animate={{ scale: 1, opacity: 1, rotate: 0 }}
      exit={{
        scale: 0.4,
        opacity: 0,
        rotate: 12,
        transition: { duration: 0.25 },
      }}
      whileDrag={{ scale: 1.04, rotate: 1.5, cursor: "grabbing" }}
      onDragEnd={handleDragEnd}
      onMouseDown={() => focusNote(note.id)}
      transition={{ type: "spring", stiffness: 400, damping: 30 }}
      style={{
        position: "absolute",
        left: note.position.x,
        top: note.position.y,
        zIndex: note.zIndex,
        width: 280,
        backgroundColor: note.color.bg,
        borderColor: note.color.border,
        color: note.color.text,
      }}
      className="rounded-2xl border-2 shadow-lg select-none flex flex-col"
    >
      {/* Header */}
      <div
        className="flex justify-between px-3 py-2 cursor-grab"
        style={{ backgroundColor: note.color.border + "88" }}
      >
        <div className="flex gap-3">
          <button onClick={() => setShowPalette((v) => !v)}>
            <MdOutlineColorLens size={22} />
          </button>

          <button onClick={() => fileInputRef.current?.click()}>
            <MdCloudUpload size={22} />
          </button>

          <button onClick={() => deleteNote(note.id)}>
            <MdDeleteForever size={22} />
          </button>
        </div>
      </div>

      {/* Palette */}
      <ColorPalette
        isOpen={showPalette}
        currentColor={note.color}
        onSelect={handleColorSelect}
      />

      {/* Text */}
      <textarea
        ref={textareaRef}
        value={note.body}
        onChange={handleTextChange}
        className="p-3 bg-transparent outline-none resize-none"
      />

      {/* Image */}
      <ImageArea note={note} fileInputRef={fileInputRef} />
    </motion.div>
  );
}