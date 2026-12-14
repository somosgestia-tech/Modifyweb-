import { motion } from "framer-motion";
import type { ReactNode } from "react";

export function Reveal({
  children,
  delay = 0,
  y = 28,
  className,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function Eyebrow({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-3 text-[11.5px] font-semibold uppercase tracking-[0.16em] ${
        dark ? "text-[#A1A1A6]" : "text-[#86868B]"
      }`}
    >
      <span aria-hidden className={`block h-[1px] w-5 ${dark ? "bg-white/25" : "bg-[#D2D2D7]"}`} />
      {children}
    </span>
  );
}
