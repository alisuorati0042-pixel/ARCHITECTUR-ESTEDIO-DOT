import { useEffect, useRef, useState } from "react";
import { motion, useInView, animate } from "framer-motion";
import { stats } from "@/lib/data";

function toPersian(n: number) {
  return n.toLocaleString("fa-IR");
}

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, value, {
      duration: 1.6,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setDisplay(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, value]);

  return (
    <span ref={ref} className="font-display text-5xl font-light text-ivory md:text-6xl">
      {toPersian(display)}
      {suffix}
    </span>
  );
}

export default function Stats() {
  return (
    <section className="relative border-y border-graphite-line bg-graphite/40 px-4 py-20 sm:px-6 md:px-10">
      <div className="mx-auto grid max-w-studio grid-cols-2 gap-10 md:grid-cols-4">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.1 }}
            className="text-center md:text-right"
          >
            <Counter value={stat.value} suffix={stat.suffix} />
            <p className="mt-2 font-mono text-[11px] tracking-widest2 text-mist">{stat.label}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
