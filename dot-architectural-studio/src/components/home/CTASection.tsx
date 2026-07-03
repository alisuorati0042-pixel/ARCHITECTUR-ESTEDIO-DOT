import { motion } from "framer-motion";
import MagneticButton from "@/components/ui/MagneticButton";

export default function CTASection() {
  return (
    <section className="relative overflow-hidden px-4 py-32 sm:px-6 md:px-10 md:py-44">
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=2400&auto=format&fit=crop"
          alt="حیاط معماری مینیمال با نور ملایم غروب"
          className="h-full w-full object-cover"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-ink/85" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="relative mx-auto max-w-2xl text-center"
      >
        <p className="font-mono text-[12px] tracking-widest2 text-brass-soft">آغاز یک پروژه</p>
        <h2 className="mt-6 font-display text-4xl font-extralight leading-[1.2] text-ivory md:text-6xl">
          زمینی در ذهن دارید؟ بیایید شکلش دهیم.
        </h2>
        <p className="mx-auto mt-6 max-w-md text-sm leading-loose text-ivory/60">
          از زمین، زمانبندی و زندگی‌ای که می‌خواهید فضا در خود جای دهد برایمان بگویید. ادامه‌اش با ماست.
        </p>
        <div className="mt-10 flex justify-center">
          <MagneticButton href="/contact" variant="solid">
            رزرو مشاوره
          </MagneticButton>
        </div>
      </motion.div>
    </section>
  );
}
