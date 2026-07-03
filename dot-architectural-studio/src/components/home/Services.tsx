import { motion } from "framer-motion";
import { ArrowUpLeft } from "lucide-react";
import { services } from "@/lib/data";

export default function Services() {
  return (
    <section className="relative bg-ink px-4 py-28 sm:px-6 md:px-10 md:py-40">
      <div className="mx-auto max-w-studio">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-[12px] tracking-widest2 text-brass-soft">آنچه انجام می‌دهیم</p>
            <h2 className="mt-5 max-w-xl font-display text-4xl font-extralight leading-[1.2] text-ivory md:text-6xl">
              یک استودیوی جامع، با یک استاندارد.
            </h2>
          </div>
          <a
            href="/services"
            className="font-mono text-[12px] text-mist transition-colors hover:text-brass"
          >
            ← همه خدمات
          </a>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: (i % 3) * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="group glass relative overflow-hidden rounded-2xl p-8 transition-all duration-500 ease-studio hover:-translate-y-1.5 hover:border-brass/40"
            >
              <div className="flex items-start justify-between">
                <span className="font-mono text-sm text-brass-dim">{service.id}</span>
                <ArrowUpLeft
                  size={18}
                  className="text-mist opacity-0 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:-translate-x-0.5 group-hover:text-brass group-hover:opacity-100"
                />
              </div>
              <h3 className="mt-8 font-display text-2xl font-light text-ivory">{service.title}</h3>
              <p className="mt-4 text-sm leading-loose text-ivory/60">{service.description}</p>
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-bl from-brass/[0.06] to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
