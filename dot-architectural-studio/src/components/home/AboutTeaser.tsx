import { motion } from "framer-motion";

export default function AboutTeaser() {
  return (
    <section className="relative bg-ink px-4 py-28 sm:px-6 md:px-10 md:py-40">
      <div className="mx-auto grid max-w-studio grid-cols-1 items-center gap-14 md:grid-cols-2 md:gap-20">
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="reg-corners relative aspect-[4/5] w-full overflow-hidden rounded-2xl"
        >
          <img
            src="https://images.unsplash.com/photo-1613977257363-707ba9348227?q=80&w=1600&auto=format&fit=crop"
            alt="معمار در حال بررسی نقشه‌ها در کنار ماکت یک ویلای بتنی مینیمال"
            className="h-full w-full object-cover"
            loading="lazy"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="font-mono text-[12px] tracking-widest2 text-brass-soft">استودیو</p>
          <h2 className="mt-5 font-display text-4xl font-extralight leading-[1.25] text-ivory md:text-5xl">
            پانزده سال ساختنِ خاموش، برای کارفرمایانی که همه چیز را می‌بینند.
          </h2>
          <p className="mt-6 max-w-lg text-sm leading-loose text-ivory/60 md:text-base">
            استودیو DOT بر یک اصل بنا شده است: خویشتنداری، شکلی از تجمل است. هر ویلا، برج و فضای داخلی که طراحی می‌کنیم از زمین، نور و زندگی‌ای که قرار است در آن جریان یابد آغاز می‌شود — هرگز از یک الگوی از پیش‌ساخته.
          </p>
          <a
            href="/about"
            className="mt-8 inline-block border-b border-brass pb-1 font-mono text-[12px] text-brass-soft transition-colors hover:text-brass"
          >
            ← داستان ما
          </a>
        </motion.div>
      </div>
    </section>
  );
}
