import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Loader2, Check, Send } from "lucide-react";
import { EMAIL, mailtoLink, sendLead, waLink } from "../config";

const PRODUCT_OPTIONS = ["MODIFY WEB", "MODIFY OPERATIONS", "MODIFY CUSTOM", "Aún no lo sé"];

const field =
  "w-full rounded-xl border border-[#E5E5E5] bg-[#F5F5F7] px-4 py-3 text-[14px] outline-none placeholder:text-[#86868B] focus:border-[#111111] focus:ring-4 focus:ring-[#111111]/10";

/** Formulario de captación. Obligatorios: nombre, email y teléfono. Todo llega a EMAIL. */
export default function LeadForm({ origin = "Formulario de contacto" }: { origin?: string }) {
  const [product, setProduct] = useState("");
  const [nombre, setNombre] = useState("");
  const [empresa, setEmpresa] = useState("");
  const [email, setEmail] = useState("");
  const [telefono, setTelefono] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [errors, setErrors] = useState<string[]>([]);
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [delivered, setDelivered] = useState(false);
  const [honey, setHoney] = useState("");

  useEffect(() => {
    const handler = (e: Event) => {
      const badge = (e as CustomEvent).detail?.badge;
      if (badge) setProduct(badge);
    };
    window.addEventListener("modify-product", handler);
    return () => window.removeEventListener("modify-product", handler);
  }, []);

  const submit = async () => {
    const e: string[] = [];
    if (nombre.trim().length < 2) e.push("Indícanos tu nombre.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) e.push("Revisa tu correo electrónico.");
    if (telefono.replace(/\D/g, "").length < 9) e.push("Indícanos un teléfono de contacto (mín. 9 cifras).");
    setErrors(e);
    if (e.length || honey) return;
    setSending(true);
    const subject = `Contacto web — ${product || "Nuevo proyecto"} — ${nombre}`;
    const res = await sendLead(subject, {
      "Nombre": nombre.trim(),
      "Empresa": empresa.trim() || "—",
      "Email": email.trim(),
      "Teléfono": telefono.trim(),
      "Solución de interés": product || "—",
      "Mensaje": mensaje.trim() || "—",
      "Origen": `${origin} · web Modify`,
    });
    setSending(false);
    setDelivered(res.ok);
    setSent(true);
  };

  const summary = [
    `Hola Modify, soy ${nombre.trim() || "…"}.`,
    product ? `Me interesa: ${product}.` : "",
    empresa.trim() ? `Empresa: ${empresa.trim()}.` : "",
    `Teléfono: ${telefono.trim() || "…"}. Email: ${email.trim() || "…"}.`,
    mensaje.trim() ? `Detalle: ${mensaje.trim().slice(0, 300)}` : "",
  ].filter(Boolean).join(" ");
  const waHref = waLink(summary);
  const mailHref = mailtoLink(
    `Contacto web — ${product || "Nuevo proyecto"} — ${nombre}`,
    [`Hola Modify,`, ``, `• Nombre: ${nombre}`, `• Empresa: ${empresa || "—"}`, `• Email: ${email}`, `• Teléfono: ${telefono}`, `• Solución de interés: ${product || "—"}`, ``, `Mensaje:`, mensaje.trim() || "—"].join("\n"),
  );

  return (
    <AnimatePresence mode="wait">
      {sent ? (
        <motion.div key="ok" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} className="py-6 text-center">
          <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-[#F5F5F7]"><Check className="h-7 w-7 text-[#111111]" strokeWidth={3} /></span>
          <h3 className="font-display mt-4 text-[22px] font-bold">{delivered ? "¡Solicitud enviada" : "Casi listo"}, {nombre.trim().split(" ")[0]}!</h3>
          <p className="mx-auto mt-2 max-w-[380px] text-[14px] text-[#777777]">
            {delivered
              ? "Hemos recibido tu formulario con todos tus datos. Te respondemos en menos de 48 h laborables."
              : "No hemos podido enviarlo automáticamente desde este navegador. Elige cómo mandárnoslo y llegará con todos tus datos ya preparados."}
          </p>
          <div className="mt-5 grid gap-2 sm:grid-cols-2">
            {!delivered && <a href={mailHref} className="rounded-2xl bg-[#111111] px-5 py-3 text-[14px] font-bold text-white sm:col-span-2">Enviar por correo a {EMAIL}</a>}
            <button onClick={() => setSent(false)} className="rounded-2xl border border-[#E5E5E5] px-5 py-3 text-[14px] font-semibold">Editar datos</button>
            <a href={waHref} target="_blank" rel="noreferrer" className="rounded-2xl bg-[#22C15E] px-5 py-3 text-[14px] font-bold text-white">{delivered ? "Adelantar por WhatsApp" : "Enviar por WhatsApp"}</a>
          </div>
        </motion.div>
      ) : (
        <motion.div key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <h3 className="font-display text-[20px] font-bold">Cuéntanos tu proyecto</h3>
          <p className="mt-1 text-[13.5px] text-[#777777]">Sin compromiso · Te respondemos con una propuesta clara.</p>
          {errors.length > 0 && (
            <div role="alert" className="mt-3 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-[13px] font-medium text-red-700">
              {errors.map((x) => <p key={x}>• {x}</p>)}
            </div>
          )}
          <form className="mt-4 grid gap-3" noValidate onSubmit={(ev) => { ev.preventDefault(); submit(); }}>
            <div>
              <p className="mb-2 text-[12.5px] font-bold">¿Qué solución te interesa? <span className="font-medium text-[#86868B]">(opcional)</span></p>
              <div className="flex flex-wrap gap-2">
                {PRODUCT_OPTIONS.map((o) => (
                  <button type="button" key={o} onClick={() => setProduct(product === o ? "" : o)} className={`rounded-full border px-3.5 py-2 text-[12.5px] font-semibold transition ${product === o ? "border-[#111111] bg-[#111111] text-white" : "border-[#E5E5E5] bg-[#F5F5F7] hover:border-[#111111]"}`}>
                    {o}
                  </button>
                ))}
              </div>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <input name="name" autoComplete="name" aria-label="Nombre" required value={nombre} onChange={(e) => setNombre(e.target.value)} placeholder="Nombre *" className={field} />
              <input name="org" autoComplete="organization" aria-label="Empresa" value={empresa} onChange={(e) => setEmpresa(e.target.value)} placeholder="Empresa (opcional)" className={field} />
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <input type="email" name="email" autoComplete="email" inputMode="email" aria-label="Correo electrónico" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email *" className={field} />
              <input type="tel" name="tel" autoComplete="tel" inputMode="tel" aria-label="Teléfono" required value={telefono} onChange={(e) => setTelefono(e.target.value)} placeholder="Teléfono *" className={field} />
            </div>
            <textarea aria-label="Mensaje" value={mensaje} onChange={(e) => setMensaje(e.target.value)} rows={3} placeholder="Cuéntanos qué necesitas (opcional)…" className={`${field} resize-none`} />
            <input type="text" name="website" tabIndex={-1} autoComplete="off" value={honey} onChange={(e) => setHoney(e.target.value)} className="absolute -left-[9999px] h-0 w-0 opacity-0" aria-hidden="true" />
            <p className="text-[12px] leading-relaxed text-[#777777]">* Solo nombre, email y teléfono son obligatorios. Usamos tus datos únicamente para responder a tu solicitud.</p>
            <button type="submit" disabled={sending} className="group inline-flex h-[54px] items-center justify-center gap-2 rounded-2xl bg-[#111111] text-[15px] font-bold text-white transition-all hover:bg-[#333333] disabled:opacity-70">
              {sending ? <>Enviando… <Loader2 className="h-4 w-4 animate-spin" /></> : <>Enviar solicitud <Send className="h-4 w-4 transition-transform group-hover:translate-x-0.5" /></>}
            </button>
          </form>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
