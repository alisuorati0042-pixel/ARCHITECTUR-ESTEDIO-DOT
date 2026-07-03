import { motion } from "framer-motion";
import { projects } from "@/lib/data";

const featured = projects.slice(0, 5);

export default function FeaturedProjects() {
  return (
    <section className="relative bg-ink px-4 py-28 sm:px-6 md:px-10 md:py-40">
      <div className="mx-auto max-w-studio">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-[12px] tracking-widest2 text-brass-soft">آثار منتخب</p>
            <h2 className="mt-5 max-w-xl font-display text-4xl font-extralight leading-[1.2] text-ivory md:text-6xl">
              پروژه‌هایی که خط آسمان و خانه را تعریف می‌کنند.
            </h2>
          </div>
          <a
            href="/portfolio"
            className="font-mono text-[12px] text-mist transition-colors hover:text-brass"
          >
            ← نمونه‌کارهای کامل
          </a>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-6">
          {featured.map((project, i) => {
            const spanClass =
              i === 0
                ? "lg:col-span-4 lg:row-span-2"
                : i === 1
                  ? "lg:col-span-2"
                  : i === 2
                    ? "lg:col-span-2"
                    : i === 3
                      ? "lg:col-span-3"
                      : "lg:col-span-3";
            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6, delay: i * 0.06, ease: [0.16, 1, 0.3, 1] }}
                className={`group relative overflow-hidden rounded-2xl ${spanClass}`}
              >
                <a href={`/projects/${project.id}`} className="block h-full">
                  <div className="relative aspect-[4/5] w-full overflow-hidden lg:aspect-auto lg:h-full lg:min-h-[280px]">
                    <img
                      src={project.image}
                      alt={`${project.title} — پروژه ${project.category} در ${project.location}`}
                      className="h-full w-full object-cover transition-transform duration-[1200ms] ease-studio group-hover:scale-110"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/10 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-95" />
                    <div className="absolute inset-x-0 bottom-0 translate-y-2 p-6 transition-transform duration-500 ease-studio group-hover:translate-y-0">
                      <p className="font-mono text-[11px] tracking-widest2 text-brass-soft">
                        {project.category} · {project.year}
                      </p>
                      <h3 className="mt-2 font-display text-2xl font-light text-ivory">{project.title}</h3>
                      <p className="mt-1 text-xs text-ivory/60">{project.location}</p>
                    </div>
                  </div>
                </a>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
