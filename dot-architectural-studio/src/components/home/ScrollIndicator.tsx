import { motion } from "framer-motion";

export default function ScrollIndicator() {
  return (
    <div className="absolute bottom-10 left-1/2 flex -translate-x-1/2 flex-col items-center gap-3">
      <span className="font-mono text-[11px] tracking-widest2 text-mist">پیمایش</span>
      <div className="relative h-12 w-px overflow-hidden bg-ivory/15">
        <motion.div
          className="absolute inset-x-0 top-0 h-1/2 bg-brass"
          animate={{ y: ["-100%", "200%"] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>
    </div>
  );
}
