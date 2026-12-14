import { useState } from "react";
import { WA_DOUBT } from "../config";
import { AnimatePresence, motion } from "framer-motion";
import { Plus, MessageCircle } from "lucide-react";
import { Reveal, Eyebrow } from "./Reveal";

const FAQS = [
  {
    q: "¿Qué tipo de proyectos desarrolla Modify?",
    a: "Diseñamos páginas web, aplicaciones móviles y plataformas web, software a medida (dashboards, CRM, paneles de gestión), automatizaciones entre herramientas e integraciones con inteligencia artificial. Si tu negocio necesita ordenar, automatizar o vender mejor, podemos ayudarte.",
  },
  {
    q: "¿Cuánto cuesta desarrollar una web o aplicación?",
    a: "Depende del alcance: una web profesional sencilla no cuesta lo mismo que una plataforma con reservas, pagos y automatizaciones. Por eso siempre pedimos primero entender tu caso y te enviamos una propuesta cerrada por escrito, con qué incluye y qué no. Sin letra pequeña. Cuéntanos qué necesitas y te orientamos en 24–48 h.",
  },
  {
    q: "¿Cuánto tiempo tarda un proyecto?",
    a: "Una web profesional suele estar lista en 2–4 semanas. Una app o un software a medida, entre 1 y 3 meses según funciones. En la propuesta te indicamos fases y fechas concretas, y ves avances durante el desarrollo, no solo al final.",
  },
  {
    q: "¿Podéis automatizar procesos de mi empresa?",
    a: "Sí. Conectamos tu web, calendario, correo, WhatsApp, facturación y CRM para que confirmaciones, avisos, informes y tareas repetitivas se hagan solas. Primero analizamos dónde pierdes más tiempo y te proponemos las automatizaciones con más impacto.",
  },
  {
    q: "¿Trabajáis con negocios pequeños?",
    a: "Sí, es nuestro día a día: restaurantes, peluquerías, entrenadores, estudios de tatuaje, comercios, empresas de servicios y comunidades. Adaptamos la solución y el presupuesto al tamaño de tu negocio, empezando por lo esencial y creciendo por fases si lo necesitas.",
  },
  {
    q: "¿Ofrecéis mantenimiento y soporte?",
    a: "Sí. Una vez lanzado el proyecto, puedes contar con mantenimiento, actualizaciones, copias de seguridad y soporte para resolver dudas o hacer mejoras. Te explicamos las opciones en la propuesta, sin permanencias forzosas.",
  },
  {
    q: "¿Podéis mejorar una web o sistema que ya tengo?",
    a: "Por supuesto. Revisamos lo que tienes, detectamos qué falla (velocidad, diseño, reservas, posicionamiento, procesos manuales) y te proponemos mejoras puntuales o una renovación completa, según te compense más. Puedes pedirnos una revisión sin compromiso.",
  },
  {
    q: "¿Trabajáis con empresas de cualquier sector?",
    a: "Sí. Trabajamos con restaurantes, clínicas, centros deportivos, peluquerías, empresas de servicios, comunidades, comercios y muchos otros sectores. Lo que cambia no es la tecnología, sino cómo la aplicamos a cada negocio: primero analizamos tu caso y después proponemos la solución adecuada.",
  },
  {
    q: "¿Cómo empieza un proyecto?",
    a: "Empieza con una conversación. Nos cuentas qué necesitas y qué quieres conseguir; analizamos tu caso y te enviamos una propuesta clara por escrito, con qué incluye, qué no, plazos y precio cerrado. Sin compromiso y sin tecnicismos.",
  },
];

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="bg-[#F5F5F7] py-16 md:py-28">
      <div className="mx-auto max-w-[900px] px-5 md:px-8">
        <Reveal className="text-center">
          <Eyebrow>Preguntas frecuentes</Eyebrow>
          <h2 className="font-display mt-4 text-[30px] font-bold tracking-[-0.02em] text-[#111111] md:text-[44px]">
            Dudas <span className="accent">habituales.</span>
          </h2>
        </Reveal>
        <div className="mt-10 space-y-3">
          {FAQS.map((f, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={f.q} delay={i * 0.04}>
                <div className={`overflow-hidden rounded-[20px] border transition-all duration-300 ${isOpen ? "border-[#111111]/40 bg-white shadow-[0_18px_50px_-20px_rgba(17,17,17,.18)]" : "border-[#E5E5E5] bg-white"}`}>
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center gap-4 px-6 py-5 text-left"
                    aria-expanded={isOpen}
                  >
                    <span className={`font-display text-[13px] font-bold ${isOpen ? "text-[#111111]" : "text-[#86868B]"}`}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="flex-1 text-[15.5px] font-bold text-[#111111] md:text-[16.5px]">{f.q}</span>
                    <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-full transition-all duration-300 ${isOpen ? "rotate-45 bg-[#111111] text-white" : "bg-[#F5F5F7] text-[#111111]"}`}>
                      <Plus className="h-4.5 w-4.5 h-[18px] w-[18px]" />
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                      >
                        <p className="px-6 pb-6 pl-[64px] text-[14.5px] leading-relaxed text-[#777777]">{f.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </div>
        <Reveal delay={0.1} className="mt-8 flex flex-col items-center justify-between gap-4 rounded-[22px] border border-[#E5E5E5] bg-white px-6 py-5 text-center sm:flex-row sm:text-left">
          <p className="text-[14.5px] font-medium text-[#111111]">¿Otra duda? Pregúntanos directamente, sin formularios eternos.</p>
          <a href={WA_DOUBT} target="_blank" rel="noreferrer" className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#22C15E] px-5 py-3 text-[14px] font-bold text-white transition hover:brightness-95">
            <MessageCircle className="h-4 w-4" /> Preguntar por WhatsApp
          </a>
        </Reveal>
      </div>
    </section>
  );
}
