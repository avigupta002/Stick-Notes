import { motion, AnimatePresence } from "framer-motion";
import { NOTE_COLORS } from "../context/NotesContext";

export default function ColorPalette({ isOpen, currentColor, onSelect }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="overflow-hidden"
        >
          <div
            className="flex gap-2 px-3 py-2 justify-center"
            style={{ backgroundColor: "rgba(0,0,0,0.06)" }}
          >
            {NOTE_COLORS.map((c) => (
              <motion.button
                key={c.id}
                whileHover={{ scale: 1.35, y: -2 }}
                whileTap={{ scale: 0.9 }}
                onClick={(e) => { e.stopPropagation(); onSelect(c); }}
                className="w-6 h-6 rounded-full border-2 transition-all"
                style={{
                  backgroundColor: c.bg,
                  borderColor: currentColor.id === c.id ? c.text : c.border,
                  boxShadow: currentColor.id === c.id ? `0 0 0 2px ${c.text}` : "none",
                }}
                title={c.id}
              />
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}