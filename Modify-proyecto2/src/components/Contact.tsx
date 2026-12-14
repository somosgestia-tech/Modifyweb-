import { useState } from "react";
import { Phone, ArrowRight, Check, Copy, Mail, MessageCircle, Clock, ShieldCheck } from "lucide-react";
import { Reveal, Eyebrow } from "./Reveal";
import { EMAIL, WHATSAPP_DISPLAY, WA_GENERIC } from "../config";
import LeadForm from "./LeadForm";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const waHref = WA_GENERIC;

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <section id="contacto" className="relative overflow-hidden bg-[#111111] py-20 text-white md:py-28">
      <div className="bg-blueprint-light absolute inset-0 opacity-50" />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[420px] w-[820px] -translate-x-1/2 rounded-full bg-white/[.06] blur-[110px]" />
      <div className="relative mx-auto max-w-[1280px] px-5 md:px-8">
        <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-14">
          <Reveal>
            <Eyebrow dark>Contacto</Eyebrow>
            <h2 className="font-display mt-4 text-[36px] font-bold leading-[1.03] tracking-[-0.02em] md:text-[56px]">
              ¿Y si empezamos a mejorar <span className="accent-dark">tu negocio?</span>
            </h2>
            <p className="mt-4 max-w-[480px] text-[16px] leading-relaxed text-white/65">
              Cuéntanos qué necesitas. Estudiaremos tu proyecto y encontraremos la mejor solución digital para tu negocio. Si aún no sabes qué necesitas, también escríbenos: te ayudamos a definirlo.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href="#solicitar" className="group inline-flex items-center gap-2 rounded-full bg-white px-7 py-4 text-[15px] font-bold text-[#111111] transition-all hover:bg-[#333333] hover:text-white">
                Solicitar propuesta <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>
              <a href={waHref} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-[#22C15E] px-7 py-4 text-[15px] font-bold transition hover:brightness-110">
                <MessageCircle className="h-4.5 w-4.5 h-[18px] w-[18px]" /> WhatsApp
              </a>
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-white/10 bg-white/[.05] p-5 backdrop-blur">
                <p className="flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.16em] text-white/50"><Mail className="h-3.5 w-3.5" /> Email</p>
                <p className="mt-2 break-all text-[15px] font-bold">{EMAIL}</p>
                <div className="mt-3 flex gap-2">
                  <a href={`mailto:${EMAIL}`} className="flex-1 rounded-xl bg-white px-3 py-2.5 text-center text-[13px] font-bold text-[#111111] transition hover:bg-[#333333] hover:text-white">Escribir</a>
                  <button onClick={copyEmail} className="grid w-11 place-items-center rounded-xl border border-white/15 transition hover:bg-white/10" aria-label="Copiar correo">
                    {copied ? <Check className="h-4 w-4 text-[#22C15E]" /> : <Copy className="h-4 w-4" />}
                  </button>
                </div>
                {copied && <p className="mt-2 text-[12px] font-semibold text-[#22C15E]">¡Copiado!</p>}
              </div>
              <div className="flex flex-col gap-3">
                <a href={waHref} target="_blank" rel="noreferrer" className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[.05] p-4 backdrop-blur transition hover:bg-white/10">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#22C15E]"><Phone className="h-5 w-5" /></span>
                  <span><span className="block text-[13.5px] font-bold">{WHATSAPP_DISPLAY}</span><span className="block text-[12.5px] text-white/55">WhatsApp directo</span></span>
                </a>
                <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[.05] p-4 backdrop-blur">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white/[.12] text-white"><Clock className="h-5 w-5" /></span>
                  <span>
                    <span className="block text-[13.5px] font-bold">Respuesta en 24–48 h</span>
                    <span className="block text-[12.5px] text-white/55">Laborables · Propuesta clara</span>
                  </span>
                </div>
                <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[.05] p-4 backdrop-blur">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#22C15E]"><ShieldCheck className="h-5 w-5" /></span>
                  <span>
                    <span className="block text-[13.5px] font-bold">Sin compromiso</span>
                    <span className="block text-[12.5px] text-white/55">Tus datos solo para tu propuesta</span>
                  </span>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div id="formulario" className="scroll-mt-24 rounded-[28px] bg-white p-6 text-[#111111] shadow-[0_40px_100px_-30px_rgba(17,17,17,.24)] md:p-8">
              <LeadForm origin="Formulario de contacto" />
            </div>
            {/* hidden dark inputs style placeholder to keep bundle consistent */}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
