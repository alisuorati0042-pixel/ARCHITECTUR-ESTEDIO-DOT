import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { testimonials } from "@/lib/data";

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const active = testimonials[index];

  // In RTL, "next" visually points left, "prev" points right
  function next() {
    setIndex((i) => (i + 1) % testimonials.length);
  }
  function prev() {
    setIndex((i) => (i - 1 + testimonials.length) % testimonials.length);
  }

  return (
    <section className="relative bg-ink px-4 py-28 sm:px-6 md:px-10 md:py-40">
      <div className="mx-auto max-w-3xl text-center">
        <p className="font-mono text-[12px] tracking-widest2 text-brass-soft">صدای کارفرمایان</p>

        <div className="relative mt-14 min-h-[280px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={active.name}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="glass rounded-2xl px-8 py-12 md:px-16 md:py-16"
            >
              <Quote className="mx-auto mb-6 text-brass" size={26} strokeWidth={1.2} />
              <p className="font-display text-xl font-light leading-loose text-ivory md:text-2xl">
                «{active.quote}»
              </p>
              <p className="mt-8 font-mono text-[12px] text-ivory">{active.name}</p>
              <p className="mt-1 text-xs text-mist">{active.role}</p>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-10 flex items-center justify-center gap-6">
          <button
            aria-label="قبلی"
            onClick={prev}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-ivory/15 text-ivory transition-colors hover:border-brass hover:text-brass"
          >
            <ChevronRight size={18} />
          </button>
          <div className="flex gap-2">
            {testimonials.map((t, i) => (
              <button
                key={t.name}
                aria-label={`نمایش نظر ${i + 1}`}
                onClick={() => setIndex(i)}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  i === index ? "w-6 bg-brass" : "w-1.5 bg-ivory/20"
                }`}
              />
            ))}
          </div>
          <button
            aria-label="بعدی"
            onClick={next}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-ivory/15 text-ivory transition-colors hover:border-brass hover:text-brass"
          >
            <ChevronLeft size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}
