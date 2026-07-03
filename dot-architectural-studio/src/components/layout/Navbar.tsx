import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import BrandMark from "@/components/ui/BrandMark";

const links = [
  { label: "درباره", href: "/about" },
  { label: "خدمات", href: "/services" },
  { label: "نمونه‌کارها", href: "/portfolio" },
  { label: "پروژه‌ها", href: "/projects" },
  { label: "مقالات", href: "/blog" },
  { label: "تماس", href: "/contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-studio ${
        scrolled ? "glass-strong py-4" : "bg-transparent py-7"
      }`}
    >
      <nav className="mx-auto flex max-w-studio items-center justify-between px-6 md:px-10">
        <a href="/" className="flex items-center gap-3" aria-label="استودیو معماری DOT — خانه">
          <BrandMark size={22} className="text-brass" />
          <span className="font-latin text-sm tracking-[0.35em] text-ivory uppercase">DOT</span>
        </a>

        <ul className="hidden items-center gap-9 md:flex">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="group relative font-mono text-[12px] text-mist transition-colors duration-300 hover:text-ivory"
              >
                {link.label}
                <span className="absolute -bottom-1.5 right-0 h-px w-0 bg-brass transition-all duration-300 ease-studio group-hover:w-full" />
              </a>
            </li>
          ))}
        </ul>

        <a
          href="/contact"
          className="hidden rounded-full border border-brass/40 px-5 py-2.5 font-mono text-[12px] text-brass-soft transition-all duration-300 hover:border-brass hover:bg-brass hover:text-ink md:inline-block"
        >
          رزرو مشاوره
        </a>

        <button
          aria-label="باز و بسته کردن منو"
          onClick={() => setOpen((v) => !v)}
          className="text-ivory md:hidden"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="glass-strong overflow-hidden md:hidden"
          >
            <ul className="flex flex-col gap-1 px-6 py-6">
              {links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="block py-3 font-display text-2xl font-light text-ivory"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li className="pt-3">
                <a
                  href="/contact"
                  onClick={() => setOpen(false)}
                  className="inline-block rounded-full border border-brass/40 px-5 py-2.5 font-mono text-[12px] text-brass-soft"
                >
                  رزرو مشاوره
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
