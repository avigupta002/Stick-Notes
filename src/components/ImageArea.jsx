import { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNotes } from "../context/NotesContext";

export default function ImageArea({ note }) {
  const { updateNote } = useNotes();
  const fileInputRef = useRef(null);
  const [preview, setPreview] = useState(false);

  // Upload image
  const handleUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (ev) =>
      updateNote(note.id, { image: ev.target.result });

    reader.readAsDataURL(file);
  };

  // Remove image
  const handleRemove = (e) => {
    e.stopPropagation();
    updateNote(note.id, { image: null });
  };

  return (
    <div className="px-3 pb-3">
      {/* ── Image Preview ── */}
      {note.image ? (
        <div className="relative rounded-xl overflow-hidden mt-1">
          <img
            src={note.image}
            alt="note attachment"
            className="w-full object-cover rounded-xl cursor-pointer"
            style={{ maxHeight: 200 }}
            onClick={(e) => {
              e.stopPropagation();
              setPreview(true);
            }}
          />

          {/* Remove button */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={handleRemove}
            className="absolute top-1.5 right-1.5 w-6 h-6 bg-black/50 text-white rounded-full text-xs flex items-center justify-center hover:bg-red-500/80 transition-colors"
          >
            ✕
          </motion.button>
        </div>
      ) : (
        /* ── Upload Placeholder ── */
        <motion.div
          whileHover={{ opacity: 0.7 }}
          onClick={(e) => {
            e.stopPropagation();
            fileInputRef.current?.click();
          }}
          className="mt-1 border-2 border-dashed rounded-xl flex items-center justify-center gap-2 py-3 cursor-pointer transition-all"
          style={{
            borderColor: note.color.border,
            color: note.color.text,
            opacity: 0.5,
          }}
        >
          <span className="text-lg">🖼️</span>
          <span
            style={{
              fontFamily: "DM Sans, sans-serif",
              fontSize: "0.72rem",
            }}
          >
            Upload image
          </span>
        </motion.div>
      )}

      {/* Hidden file input */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleUpload}
      />

      {/* ── Fullscreen Image Modal ── */}
      <AnimatePresence>
        {preview && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPreview(false)}
            className="fixed inset-0 bg-black/80 flex items-center justify-center z-[999]"
          >
            <motion.img
              src={note.image}
              className="max-w-[90%] max-h-[90%] rounded-xl"
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              onClick={(e) => e.stopPropagation()}
            />

            {/* Close button */}
            <button
              onClick={() => setPreview(false)}
              className="absolute top-5 right-5 text-white text-3xl"
            >
              ✕
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}