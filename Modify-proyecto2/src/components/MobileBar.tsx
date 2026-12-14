import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { WA_GENERIC } from "../config";
import { WhatsAppGlyph } from "./Devices";

/**
 * Barra de acción fija solo en móvil/tablet: la conversión siempre al alcance del pulgar.
 * Aparece al salir del hero y se oculta cuando el formulario ya está a la vista.
 */
export default function MobileBar() {
  const [pastHero, setPastHero] = useState(false);
  const [formVisible, setFormVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setPastHero(window.scrollY > 520);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const targets = ["solicitar", "contacto"].map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const visible = new Set<Element>();
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => (e.isIntersecting ? visible.add(e.target) : visible.delete(e.target)));
        setFormVisible(visible.size > 0);
      },
      { threshold: 0.12 }
    );
    targets.forEach((t) => io.observe(t));
    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);

  const show = pastHero && !formVisible;

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ y: 90, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 90, opacity: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-x-0 bottom-0 z-[60] px-3 pt-2 lg:hidden"
          style={{ paddingBottom: "max(12px, env(safe-area-inset-bottom))" }}
        >
          <div className="mx-auto flex max-w-[480px] items-center gap-2 rounded-[26px] border border-black/5 bg-white/90 p-2 shadow-[0_18px_50px_-12px_rgba(17,17,17,.28)] backdrop-blur-xl">
            <a
              href="#solicitar"
              className="flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-[#111111] text-[15px] font-semibold text-white active:scale-[0.98]"
            >
              Solicitar propuesta <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href={WA_GENERIC}
              target="_blank"
              rel="noreferrer"
              aria-label="Escribir por WhatsApp"
              className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[#22C15E] text-white active:scale-95"
            >
              <WhatsAppGlyph className="h-6 w-6" />
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
