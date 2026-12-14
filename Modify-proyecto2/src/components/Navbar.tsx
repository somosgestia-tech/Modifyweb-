import { useEffect, useState } from "react";
import { EMAIL, WA_GENERIC } from "../config";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Menu, X } from "lucide-react";
import Logo from "./Logo";

const links = [
  { label: "Servicios", href: "#soluciones" },
  { label: "Soluciones", href: "#demos" },
  { label: "Proyectos", href: "#proyectos" },
  { label: "Sobre Modify", href: "#filosofia" },
  { label: "Contacto", href: "#contacto" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled || open
            ? "border-b border-[#E5E5E5] bg-white/85 backdrop-blur-xl shadow-[0_8px_30px_-12px_rgba(17,17,17,.15)]"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <div
          className={`relative mx-auto flex max-w-[1680px] items-center justify-between px-5 transition-[height] duration-500 md:px-8 lg:px-[4vw] ${
            scrolled ? "h-[68px] lg:h-[76px]" : "h-[72px] lg:h-[112px]"
          }`}
        >
          <Logo tagline />
          <nav className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-[clamp(28px,3.4vw,52px)] lg:flex" aria-label="Navegación principal">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="group relative whitespace-nowrap text-[14px] font-medium tracking-[-0.01em] text-[#111111] transition-opacity hover:opacity-60"
              >
                {l.label}
              </a>
            ))}
          </nav>
          <a
            href="#solicitar"
            className="group hidden h-[44px] items-center gap-2.5 rounded-full bg-[#111111] px-[22px] text-[14px] font-medium text-white transition-all hover:bg-[#333333] active:scale-[0.98] lg:inline-flex"
          >
            Hablemos
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </a>
          <button
            onClick={() => setOpen(!open)}
            className="grid h-11 w-11 place-items-center rounded-full border border-[#E5E5E5] bg-white lg:hidden"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-x-3 top-[80px] z-50 overflow-hidden rounded-3xl border border-[#E5E5E5] bg-white p-3 shadow-[0_30px_80px_-20px_rgba(17,17,17,.18)] lg:hidden"
          >
            <nav className="flex flex-col" aria-label="Menú móvil">
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between rounded-2xl px-5 py-4 text-[16px] font-semibold text-[#111111] hover:bg-[#F5F5F7]"
                >
                  {l.label}
                  <ArrowRight aria-hidden className="h-4 w-4 text-[#86868B]" />
                </a>
              ))}
              <div className="mt-2 grid gap-2 border-t border-[#E5E5E5] pt-3">
                <a
                  href="#solicitar"
                  onClick={() => setOpen(false)}
                  className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#111111] px-5 py-4 text-[15px] font-semibold text-white"
                >
                  Solicitar propuesta <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href={WA_GENERIC}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#22C15E] px-5 py-4 text-[15px] font-semibold text-white"
                >
                  Escribir por WhatsApp
                </a>
                <a
                  href={`mailto:${EMAIL}`}
                  className="inline-flex items-center justify-center rounded-2xl border border-[#E5E5E5] px-5 py-3.5 text-[14px] font-medium text-[#111111]"
                >
                  {EMAIL}
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
