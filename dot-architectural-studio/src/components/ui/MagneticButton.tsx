import { useRef, type ReactNode, type MouseEvent } from "react";
import { motion } from "framer-motion";

export default function MagneticButton({
  href,
  children,
  variant = "solid",
}: {
  href: string;
  children: ReactNode;
  variant?: "solid" | "outline";
}) {
  const ref = useRef<HTMLAnchorElement>(null);

  function handleMove(e: MouseEvent<HTMLAnchorElement>) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    el.style.transform = `translate(${x * 0.25}px, ${y * 0.35}px)`;
  }

  function handleLeave() {
    const el = ref.current;
    if (!el) return;
    el.style.transform = "translate(0px, 0px)";
  }

  const base =
    "inline-flex items-center justify-center gap-2 rounded-full px-8 py-4 font-mono text-[11px] uppercase tracking-[0.18em] transition-colors duration-300 ease-studio";
  const styles =
    variant === "solid"
      ? "bg-brass text-ink hover:bg-brass-soft"
      : "border border-ivory/25 text-ivory hover:border-brass hover:text-brass";

  return (
    <motion.span
      whileHover={{ scale: 1.03 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="inline-block"
    >
      <a
        ref={ref}
        href={href}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        className={`${base} ${styles}`}
        style={{ transition: "transform 0.2s var(--ease-studio), background-color 0.3s, color 0.3s" }}
      >
        {children}
      </a>
    </motion.span>
  );
}
