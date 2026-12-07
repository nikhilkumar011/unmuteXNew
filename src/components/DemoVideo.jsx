import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { motion } from "motion/react";
import { X } from "lucide-react";
import { lockScroll } from "../lib/smooth.js";

export const DEMO_VIDEO = {
  src: "/videos/unmutex-demo.mp4",
  poster: "/videos/unmutex-demo-poster.jpg",
};

export default function DemoVideo({ onClose }) {
  const closeRef = useRef(null);

  useEffect(() => {
    const prev = document.activeElement;
    closeRef.current?.focus();
    lockScroll(true);
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      lockScroll(false);
      prev?.focus?.();
    };
  }, [onClose]);

  return createPortal(
    <motion.div
      className="demo-modal"
      role="dialog"
      aria-modal="true"
      aria-label="Unmutex demo video"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.2 } }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <button ref={closeRef} className="player-close" onClick={onClose} aria-label="Close video">
        <X size={22} />
      </button>
      <motion.div
        className="demo-frame"
        initial={{ opacity: 0, scale: 0.92, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.15 } }}
        transition={{ type: "spring", bounce: 0.2, visualDuration: 0.45 }}
      >
        <video src={DEMO_VIDEO.src} poster={DEMO_VIDEO.poster} controls autoPlay playsInline preload="auto" />
        <p className="demo-caption">What is Unmutex? A quick look at the community, in under two minutes.</p>
      </motion.div>
    </motion.div>,
    document.body
  );
}
