"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Gamepad2 } from "lucide-react";

interface FloatingGameButtonProps {
  onClick: () => void;
}

export default function FloatingGameButton({ onClick }: FloatingGameButtonProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      className="fixed bottom-6 right-6 z-40"
      initial={{ opacity: 0, scale: 0, y: 50 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay: 2, duration: 0.5, type: "spring" }}
    >
      <motion.button
        type="button"
        aria-label="Play Snake"
        onClick={onClick}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="relative flex items-center gap-2 px-4 py-3 bg-[#2457E6] text-white rounded-full shadow-lg shadow-[#2457E6]/15 hover:bg-[#173FAA] hover:shadow-[#2457E6]/20 transition-all"
      >
        <motion.div
          animate={{ rotate: isHovered ? [0, -10, 10, 0] : 0 }}
          transition={{ duration: 0.4 }}
        >
          <Gamepad2 className="w-5 h-5" />
        </motion.div>
        
        <AnimatePresence>
          {isHovered && (
            <motion.span
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: "auto", opacity: 1 }}
              exit={{ width: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="hidden md:inline-block text-sm font-medium whitespace-nowrap overflow-hidden"
            >
              Play Snake
            </motion.span>
          )}
        </AnimatePresence>

        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-full bg-[#2457E6]"
          animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0, 0.5] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          style={{ zIndex: -1 }}
        />
      </motion.button>
    </motion.div>
  );
}
