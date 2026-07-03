import { Instagram, Linkedin, Twitter } from "lucide-react";

const columns = [
  {
    title: "استودیو",
    links: [
      { label: "درباره ما", href: "/about" },
      { label: "تیم", href: "/about#team" },
      { label: "خدمات", href: "/services" },
      { label: "مقالات", href: "/blog" },
    ],
  },
  {
    title: "آثار",
    links: [
      { label: "نمونه‌کارها", href: "/portfolio" },
      { label: "پروژه‌ها", href: "/projects" },
      { label: "مسکونی", href: "/portfolio?category=residential" },
      { label: "تجاری", href: "/portfolio?category=commercial" },
    ],
  },
  {
    title: "ارتباط",
    links: [
      { label: "تماس", href: "/contact" },
      { label: "رزرو مشاوره", href: "/contact" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-graphite-line bg-ink">
      <div className="mx-auto max-w-studio px-6 pb-10 pt-20 md:px-10">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <p className="font-display text-4xl font-light leading-[1.15] text-ivory md:text-5xl">
              بیایید فضای آینده‌تان را
              <br />
              با هم طراحی کنیم.
            </p>
            <a
              href="/contact"
              className="mt-8 inline-block border-b border-brass pb-1 font-mono text-[12px] text-brass-soft transition-colors hover:text-brass"
            >
              ← شروع یک پروژه
            </a>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <p className="font-mono text-[11px] tracking-widest2 text-mist">{col.title}</p>
              <ul className="mt-5 space-y-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-ivory/80 transition-colors hover:text-brass"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-20 flex flex-col items-start justify-between gap-6 border-t border-graphite-line pt-8 md:flex-row md:items-center">
          <p className="font-mono text-[12px] text-mist">
            © ۱۴۰۴ استودیو معماری DOT. تمامی حقوق محفوظ است.
          </p>
          <div className="flex items-center gap-5">
            <a href="#" aria-label="اینستاگرام" className="text-mist transition-colors hover:text-brass">
              <Instagram size={17} />
            </a>
            <a href="#" aria-label="لینکدین" className="text-mist transition-colors hover:text-brass">
              <Linkedin size={17} />
            </a>
            <a href="#" aria-label="توییتر" className="text-mist transition-colors hover:text-brass">
              <Twitter size={17} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
