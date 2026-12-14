import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, Mail, ArrowUp, MessageCircle } from "lucide-react";
import { LogoFull } from "./Logo";
import { EMAIL, WHATSAPP_DISPLAY, WA_GENERIC } from "../config";

function LegalModal({ title, open, onClose, children }: { title: string; open: boolean; onClose: () => void; children: React.ReactNode }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[80] grid place-items-center bg-[#111111]/70 p-4 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.97 }}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[80vh] w-full max-w-[640px] overflow-y-auto rounded-[24px] bg-white p-7 text-[#111111] md:p-9"
          >
            <div className="flex items-start justify-between gap-4">
              <h3 className="font-display text-[20px] font-bold">{title}</h3>
              <button onClick={onClose} className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#F5F5F7] hover:bg-[#E5E5E5]" aria-label="Cerrar">
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="mt-4 space-y-3 text-[14px] leading-relaxed text-[#333333]">{children}</div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function Footer() {
  const [legal, setLegal] = useState<null | "aviso" | "privacidad">(null);

  return (
    <>
      <footer className="border-t border-white/10 bg-[#111111] pb-28 pt-14 lg:pb-8 text-white">
        <div className="mx-auto max-w-[1280px] px-5 md:px-8">
          <div className="grid gap-10 md:grid-cols-[1.2fr_.8fr_.8fr_1fr]">
            <div>
              <a href="#inicio" aria-label="Modify — Ir al inicio" className="inline-block transition-opacity hover:opacity-90">
                <LogoFull className="h-auto w-[210px]" />
              </a>
              <p className="mt-5 max-w-[300px] text-[14px] leading-relaxed text-white/55">
                Soluciones digitales para empresas: webs, aplicaciones, software a medida y automatización con IA.
              </p>
              <a href={`mailto:${EMAIL}`} className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2.5 text-[13.5px] font-semibold transition hover:border-white/40 hover:bg-white/5">
                <Mail className="h-4 w-4 text-[#A1A1A6]" /> {EMAIL}
              </a>
              <a href={WA_GENERIC} target="_blank" rel="noreferrer" className="ml-2 mt-4 inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2.5 text-[13.5px] font-semibold transition hover:border-white/40 hover:bg-white/5">
                <MessageCircle className="h-4 w-4 text-[#22C15E]" /> {WHATSAPP_DISPLAY}
              </a>
            </div>
            <div>
              <p className="text-[12px] font-bold uppercase tracking-[0.2em] text-white/40">Web</p>
              <ul className="mt-4 space-y-2.5 text-[14px] font-medium text-white/70">
                <li><a href="#soluciones" className="hover:text-white">Soluciones</a></li>
                <li><a href="#proyectos" className="hover:text-white">Proyectos</a></li>
                <li><a href="#proceso" className="hover:text-white">Metodología</a></li>
                <li><a href="#filosofia" className="hover:text-white">Filosofía</a></li>
                <li><a href="#demos" className="hover:text-white">Demos</a></li>
              </ul>
            </div>
            <div>
              <p className="text-[12px] font-bold uppercase tracking-[0.2em] text-white/40">Soluciones</p>
              <ul className="mt-4 space-y-2.5 text-[14px] font-medium text-white/70">
                <li><a href="#soluciones" className="hover:text-white">Modify Web</a></li>
                <li><a href="#soluciones" className="hover:text-white">Modify Operations</a></li>
                <li><a href="#soluciones" className="hover:text-white">Modify Custom</a></li>
                <li><a href="#soluciones" className="hover:text-white">Modify AI</a></li>
              </ul>
            </div>
            <div>
              <p className="text-[12px] font-bold uppercase tracking-[0.2em] text-white/40">Empieza hoy</p>
              <p className="mt-4 text-[14px] leading-relaxed text-white/55">Cuéntanos qué necesitas y te enviamos una propuesta clara en 24–48 h.</p>
              <a href="#solicitar" className="mt-4 inline-flex rounded-full bg-white px-6 py-3 text-[14px] font-bold text-[#111111] transition hover:bg-[#333333] hover:text-white">
                Solicitar propuesta
              </a>
            </div>
          </div>
          <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-[13px] text-white/45 md:flex-row">
            <p>© {new Date().getFullYear()} Modify · Soluciones digitales. Todos los derechos reservados.</p>
            <div className="flex items-center gap-5">
              <button onClick={() => setLegal("aviso")} className="hover:text-white">Aviso legal</button>
              <button onClick={() => setLegal("privacidad")} className="hover:text-white">Política de privacidad</button>
              <a href="#inicio" className="grid h-10 w-10 place-items-center rounded-full border border-white/15 transition hover:bg-white hover:text-[#111111]" aria-label="Volver arriba">
                <ArrowUp className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </footer>

      <LegalModal title="Aviso legal" open={legal === "aviso"} onClose={() => setLegal(null)}>
        <p><strong>Titular:</strong> Modify · Soluciones digitales. Contacto: somosgestia@gmail.com</p>
        <p>Esta web presenta los servicios de diseño y desarrollo web, aplicaciones, software a medida, automatización e inteligencia artificial ofrecidos por Modify.</p>
        <p>Los contenidos (textos, diseños y maquetas) tienen fines informativos e ilustrativos. Las interfaces mostradas son demostraciones con datos ficticios y no corresponden a clientes reales salvo indicación expresa.</p>
        <p>El uso de esta web no establece relación contractual. Cualquier proyecto se regirá por la propuesta específica aceptada por ambas partes.</p>
        <p>Para cualquier cuestión legal, escríbenos a somosgestia@gmail.com.</p>
      </LegalModal>

      <LegalModal title="Política de privacidad" open={legal === "privacidad"} onClose={() => setLegal(null)}>
        <p><strong>Responsable:</strong> Modify · somosgestia@gmail.com</p>
        <p><strong>Datos que recogemos:</strong> únicamente los que nos facilitas en los formularios (nombre, empresa, email, teléfono y descripción del proyecto) para preparar tu propuesta.</p>
        <p><strong>Finalidad:</strong> responder a tu solicitud y enviarte la propuesta. No cedemos tus datos a terceros ni los usamos con fines publicitarios.</p>
        <p><strong>Envío:</strong> al pulsar “Solicitar propuesta” tus datos se envían a nuestro correo mediante un servicio de reenvío de formularios (FormSubmit). También puedes escribirnos por WhatsApp al {WHATSAPP_DISPLAY}.</p>
        <p><strong>Derechos:</strong> puedes pedir acceso, rectificación o eliminación de tus datos escribiendo a somosgestia@gmail.com.</p>
      </LegalModal>

      {/* WhatsApp flotante */}
      <a
        href={WA_GENERIC}
        target="_blank"
        rel="noreferrer"
        aria-label="Contactar por WhatsApp"
        className="group fixed bottom-5 right-5 z-[60] hidden items-center lg:flex gap-2 rounded-full bg-[#22C15E] py-3 pl-4 pr-4 text-white shadow-[0_16px_40px_-10px_rgba(34,193,94,.6)] transition-all hover:pr-5"
      >
        <span className="relative">
          <svg viewBox="0 0 24 24" className="h-6 w-6 fill-current"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5.1-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.6-6.1c-.3-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4 0-.5.1-.7l.4-.5c.1-.2.1-.3 0-.5L9.4 8c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.2-.7.6-.2.5-.9 2.1-.9 4.3a7.4 7.4 0 0 0 1.6 3.9 8.3 8.3 0 0 0 5.6 2.7c.8.1 1.4-.1 1.9-.3.5-.2 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2 0-.1-.2-.1-.5-.2z" /></svg>
          <span className="animate-ping-soft absolute inset-0 rounded-full bg-white/40" />
        </span>
        <span className="max-w-0 overflow-hidden whitespace-nowrap text-[14px] font-bold transition-all duration-300 group-hover:max-w-[140px]">¿Hablamos?</span>
      </a>
    </>
  );
}
