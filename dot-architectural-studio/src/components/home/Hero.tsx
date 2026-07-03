import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import MagneticButton from "@/components/ui/MagneticButton";
import ScrollIndicator from "@/components/home/ScrollIndicator";

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const overlayOpacity = useTransform(scrollYProgress, [0, 1], [0.55, 0.92]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={ref} className="relative h-[100svh] w-full overflow-hidden bg-ink">
      <motion.div style={{ y: imageY }} className="absolute inset-0 h-[124%] w-full">
        <img
          src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=2400&auto=format&fit=crop"
          alt="ویلای مینیمال بتنی با نمای شیشه‌ای مشرف به استخر منظر در غروب"
          className="h-full w-full object-cover"
          loading="eager"
        />
      </motion.div>

      <motion.div
        style={{ opacity: overlayOpacity }}
        className="absolute inset-0 bg-gradient-to-b from-ink/70 via-ink/30 to-ink"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-transparent" />

      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="reg-corners relative mx-4 flex h-full flex-col justify-end px-4 pb-28 sm:mx-8 sm:px-6 md:mx-10 md:pb-32"
      >
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="mb-6 font-mono text-[12px] tracking-widest2 text-brass-soft"
        >
          استودیو معماری لوکس
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.05, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-4xl font-display text-[12vw] font-extralight leading-[1.05] text-ivory sm:text-6xl md:text-7xl lg:text-[6.4rem]"
        >
          طراحیِ
          <br />
          فضاهای آینده
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.3, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8 max-w-md text-sm leading-loose text-ivory/70 md:text-base"
        >
          ما ویلاها، نشانه‌های شهری و فضاهای داخلی را طراحی می‌کنیم؛ جایی که نور، مصالح و تناسب به‌مثابه یک نظمِ واحد به کار گرفته می‌شوند.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.5, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <MagneticButton href="/portfolio" variant="solid">
            مشاهده پروژه‌ها
          </MagneticButton>
          <MagneticButton href="/contact" variant="outline">
            رزرو مشاوره
          </MagneticButton>
        </motion.div>
      </motion.div>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 1.9 }}>
        <ScrollIndicator />
      </motion.div>

      <div className="absolute left-6 top-1/2 hidden -translate-y-1/2 -rotate-90 font-mono text-[11px] tracking-widest2 text-mist md:block md:left-10">
        تأسیس ۱۳۹۰ — فعالیت جهانی
      </div>
    </section>
  );
}
