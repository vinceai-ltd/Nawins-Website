import { motion } from "framer-motion";

type Spark = {
  id: number;
  left: string;
  top: string;
  size: number;
  duration: number;
  delay: number;
  driftX: number;
  isStar?: boolean;
};

const SPARKS: Spark[] = [
  { id: 1, left: "7%", top: "78%", size: 3, duration: 7.5, delay: 0.2, driftX: 12 },
  { id: 2, left: "14%", top: "32%", size: 2.5, duration: 9.2, delay: 1.4, driftX: -8, isStar: true },
  { id: 3, left: "23%", top: "86%", size: 4, duration: 8.4, delay: 0.8, driftX: 15 },
  { id: 4, left: "34%", top: "24%", size: 2.5, duration: 10.1, delay: 2.1, driftX: -10 },
  { id: 5, left: "42%", top: "72%", size: 3.5, duration: 7.9, delay: 0.5, driftX: 9, isStar: true },
  { id: 6, left: "53%", top: "18%", size: 3, duration: 8.8, delay: 1.7, driftX: -12 },
  { id: 7, left: "61%", top: "82%", size: 4, duration: 7.2, delay: 0.4, driftX: 14, isStar: true },
  { id: 8, left: "70%", top: "38%", size: 2.5, duration: 9.6, delay: 1.1, driftX: -14 },
  { id: 9, left: "79%", top: "68%", size: 3.5, duration: 8.1, delay: 2.4, driftX: 10 },
  { id: 10, left: "86%", top: "22%", size: 3, duration: 7.7, delay: 0.9, driftX: -9, isStar: true },
  { id: 11, left: "92%", top: "76%", size: 3.5, duration: 8.9, delay: 1.9, driftX: -12 },
  { id: 12, left: "48%", top: "48%", size: 2, duration: 10.5, delay: 0.1, driftX: 8 },
  { id: 13, left: "18%", top: "58%", size: 3, duration: 9.0, delay: 2.8, driftX: 11 },
  { id: 14, left: "66%", top: "14%", size: 2.5, duration: 8.3, delay: 1.5, driftX: -7, isStar: true },
];

/**
 * Refined rising glowing sparks & subtle constellation glints for dark Midnight Navy sections.
 * Respects Framer Motion reduced-motion configuration cleanly.
 */
export default function AmbientSparks({ density = "normal" }: { density?: "normal" | "subtle" }) {
  const items = density === "subtle" ? SPARKS.slice(0, 8) : SPARKS;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none z-[1]"
    >
      {items.map((s) => (
        <motion.span
          key={s.id}
          style={{
            left: s.left,
            top: s.top,
            width: s.isStar ? s.size * 2.2 : s.size,
            height: s.isStar ? s.size * 2.2 : s.size,
          }}
          initial={{ opacity: 0.15, y: 0, x: 0, scale: 0.85 }}
          animate={{
            opacity: [0.12, 0.72, 0.25, 0.65, 0.12],
            y: [-4, -36, -68],
            x: [0, s.driftX, s.driftX * 0.6],
            scale: [0.85, 1.25, 0.9],
          }}
          transition={{
            duration: s.duration,
            delay: s.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute"
        >
          {s.isStar ? (
            <svg viewBox="0 0 16 16" fill="none" className="w-full h-full drop-shadow-[0_0_8px_rgba(126,218,214,0.85)]">
              <path
                d="M8 0L9.6 6.4L16 8L9.6 9.6L8 16L6.4 9.6L0 8L6.4 6.4L8 0Z"
                fill="#7EDAD6"
              />
            </svg>
          ) : (
            <span className="block w-full h-full rounded-full bg-[#7EDAD6] shadow-[0_0_10px_2px_rgba(126,218,214,0.65)]" />
          )}
        </motion.span>
      ))}
    </div>
  );
}
