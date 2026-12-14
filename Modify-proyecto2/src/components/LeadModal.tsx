import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import LeadForm from "./LeadForm";

/**
 * Ventana del formulario. Se abre desde cualquier enlace a "#solicitar"
 * (o con window.dispatchEvent(new Event("modify-open-form"))).
 */
export default function LeadModal() {
  const [open, setOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement | null)?.closest?.("a");
      if (!a) return;
      const href = a.getAttribute("href");
      if (href === "#solicitar") {
        e.preventDefault();
        setOpen(true);
      }
    };
    const onOpen = () => setOpen(true);
    document.addEventListener("click", onClick);
    window.addEventListener("modify-open-form", onOpen);
    return () => {
      document.removeEventListener("click", onClick);
      window.removeEventListener("modify-open-form", onOpen);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    setTimeout(() => closeRef.current?.focus(), 50);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[120] flex items-end justify-center bg-[#111111]/55 p-0 backdrop-blur-sm sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onMouseDown={(e) => e.target === e.currentTarget && setOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Solicitar propuesta"
        >
          <motion.div
            initial={{ y: 40, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 30, opacity: 0 }}
            transition={{ type: "spring", damping: 28, stiffness: 320 }}
            className="relative max-h-[94dvh] w-full max-w-[560px] overflow-y-auto rounded-t-[28px] bg-white p-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] shadow-[0_40px_100px_-20px_rgba(0,0,0,.5)] sm:rounded-[28px] sm:p-8"
          >
            <button ref={closeRef} onClick={() => setOpen(false)} className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-[#F5F5F7] text-[#111111] transition hover:bg-[#E8E8ED]" aria-label="Cerrar">
              <X className="h-5 w-5" />
            </button>
            <div className="[&_h3]:pr-12 [&_p:first-of-type]:pr-12">
              <LeadForm origin="Ventana de solicitud" />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
