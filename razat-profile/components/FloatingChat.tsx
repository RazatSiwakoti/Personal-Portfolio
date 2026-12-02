"use client";

// FloatingChat.tsx: round chat button fixed to the bottom-right corner of every page.
// Click it to open a small chat window. Nothing works yet: the window just says "Coming soon".
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { useEffect, useState } from "react";
import { FaMessage, FaRobot, FaXmark } from "react-icons/fa6";

const CHAT_NAME = "mybestlou";

export default function FloatingChat() {
  const [open, setOpen] = useState(false);

  // Escape closes the window
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="floating-chat">
        <AnimatePresence>
          {open && (
            <motion.div
              id="chat-window"
              role="dialog"
              aria-label={`Chat with ${CHAT_NAME}`}
              className="card chat-window overflow-hidden"
              initial={{ opacity: 0, y: 16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.96 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* Header bar: just the name */}
              <div className="chat-header flex items-center gap-3 px-4 py-3">
                <span className="icon-badge" aria-hidden="true">
                  <FaRobot className="h-5 w-5" />
                </span>
                <p className="font-semibold">{CHAT_NAME}</p>
              </div>

              {/* Body: only "Coming soon" for now */}
              <p className="px-4 py-10 text-center text-base">Coming soon</p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* The round button */}
        <button
          type="button"
          className="chat-launcher"
          aria-label={open ? "Close chat" : "Open chat"}
          aria-expanded={open}
          aria-controls="chat-window"
          onClick={() => setOpen(!open)}
        >
          {open ? (
            <FaXmark className="h-5 w-5" />
          ) : (
            <FaMessage className="h-5 w-5" />
          )}
        </button>
      </div>
    </MotionConfig>
  );
}
