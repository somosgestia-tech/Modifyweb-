import { useMemo, useState } from "react";
import { EMAIL, mailtoLink, sendLead, waLink } from "../config";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Bot,
  Briefcase,
  Building2,
  CalendarCheck,
  Loader2,
  CalendarClock,
  CalendarRange,
  Check,
  Compass,
  Dumbbell,
  Flame,
  Globe,
  LayoutDashboard,
  PenTool,
  Scissors,
  Send,
  Smartphone,
  Store,
  UtensilsCrossed,
  Workflow,
  LayoutGrid,
  Mail,
  MessageCircle,
} from "lucide-react";

export const PROJECT_TYPES = [
  { id: "web", label: "Una página web", desc: "Web profesional para captar clientes", icon: Globe },
  { id: "app", label: "Una aplicación", desc: "App móvil o plataforma web", icon: Smartphone },
  { id: "software", label: "Software a medida", desc: "Herramienta adaptada a tu negocio", icon: LayoutDashboard },
  { id: "automatizar", label: "Automatizar procesos", desc: "Ahorra tiempo conectando herramientas", icon: Workflow },
  { id: "ia", label: "Inteligencia artificial", desc: "Asistentes y automatización inteligente", icon: Bot },
  { id: "duda", label: "No lo tengo claro todavía", desc: "Te ayudamos a definirlo", icon: Compass },
];

export const BUSINESS_TYPES = [
  { id: "restaurante", label: "Restaurante u hostelería", icon: UtensilsCrossed },
  { id: "deporte", label: "Centro deportivo o entrenador", icon: Dumbbell },
  { id: "belleza", label: "Peluquería o estética", icon: Scissors },
  { id: "tatuaje", label: "Estudio de tatuajes", icon: PenTool },
  { id: "servicios", label: "Empresa de servicios", icon: Briefcase },
  { id: "comunidad", label: "Comunidad de propietarios", icon: Building2 },
  { id: "comercio", label: "Comercio o profesional", icon: Store },
  { id: "otro", label: "Otro sector", icon: LayoutGrid },
];

export const GOALS_MAP: Record<string, string[]> = {
  web: ["Dar a conocer mi negocio", "Captar clientes y pedidos", "Vender online", "Reservas online", "Mejorar mi imagen profesional", "Automatizar el contacto"],
  app: ["Reservas y citas", "Gestión de clientes", "Zona privada de clientes", "Gestión interna del equipo", "Cobros y suscripciones", "Notificaciones automáticas"],
  software: ["Gestionar clientes y datos", "Organizar tareas y equipo", "Presupuestos y facturación", "Control de incidencias", "Panel de administración", "Informes y cuadros de mando"],
  automatizar: ["Automatizar mensajes y avisos", "Conectar mis herramientas", "Eliminar tareas repetitivas", "Organizar información sola", "Generar informes automáticos", "Sincronizar calendarios y reservas"],
  ia: ["Asistente que responda a clientes", "Automatizar textos y contenidos", "Analizar mis datos", "Mejorar la atención al cliente", "Clasificar y responder emails", "Ayuda para decidir mejor"],
  duda: ["Mejorar mi presencia digital", "Organizar mejor mi negocio", "Ahorrar tiempo cada semana", "Descubrir qué es posible", "Modernizar lo que ya tengo"],
};

const TIMINGS = [
  { id: "ya", label: "Lo antes posible", desc: "Quiero empezar ya", icon: Flame },
  { id: "mes", label: "Durante este mes", desc: "Tengo fecha cercana", icon: CalendarCheck },
  { id: "trimestre", label: "En 1–3 meses", desc: "Estoy planificando", icon: CalendarRange },
  { id: "abierto", label: "Sin fecha definida", desc: "Solo estoy explorando", icon: CalendarClock },
];

const STEP_TITLES = [
  "¿Qué estás buscando?",
  "¿Para qué tipo de negocio?",
  "¿Qué necesitas conseguir?",
  "¿Cuándo te gustaría tenerlo?",
  "¿Dónde te enviamos la propuesta?",
];

type Contact = { nombre: string; empresa: string; email: string; telefono: string; descripcion: string };

export function buildMailto(data: {
  projectType: string;
  businessType: string;
  goals: string[];
  timing: string;
  contact: Contact;
}) {
  const pt = PROJECT_TYPES.find((p) => p.id === data.projectType)?.label ?? data.projectType;
  const bt = BUSINESS_TYPES.find((b) => b.id === data.businessType)?.label ?? data.businessType;
  const tm = TIMINGS.find((t) => t.id === data.timing)?.label ?? data.timing;
  const subject = `Solicitud de propuesta — ${pt} — ${data.contact.nombre || "Nuevo proyecto"}`;
  const body = [
    `Hola Modify,`,
    ``,
    `Quiero solicitar una propuesta para mi proyecto:`,
    ``,
    `• Qué busco: ${pt}`,
    `• Tipo de negocio: ${bt}`,
    `• Objetivos: ${data.goals.join(", ") || "—"}`,
    `• Plazo: ${tm}`,
    ``,
    `• Nombre: ${data.contact.nombre}`,
    `• Empresa: ${data.contact.empresa || "—"}`,
    `• Email: ${data.contact.email}`,
    `• Teléfono: ${data.contact.telefono || "—"}`,
    ``,
    `Descripción del proyecto:`,
    data.contact.descripcion || "—",
    ``,
    `Gracias.`,
  ].join("\n");
  return { subject, body, url: mailtoLink(subject, body) };
}

export function buildWhatsApp(data: {
  projectType: string;
  businessType: string;
  goals: string[];
  timing: string;
  contact: Contact;
}) {
  const pt = PROJECT_TYPES.find((p) => p.id === data.projectType)?.label ?? data.projectType;
  const bt = BUSINESS_TYPES.find((b) => b.id === data.businessType)?.label ?? data.businessType;
  const text = `Hola Modify, soy ${data.contact.nombre || "…"}. Busco: ${pt} para ${bt}. Objetivos: ${data.goals.slice(0, 3).join(", ") || "—"}. Mi email es ${data.contact.email || "…"}. ${data.contact.descripcion ? "Detalle: " + data.contact.descripcion.slice(0, 220) : ""}`;
  return waLink(text);
}

export default function SmartForm({ id = "solicitar" }: { id?: string }) {
  const [step, setStep] = useState(0);
  const [fullMode, setFullMode] = useState(false);
  const [projectType, setProjectType] = useState("");
  const [businessType, setBusinessType] = useState("");
  const [goals, setGoals] = useState<string[]>([]);
  const [timing, setTiming] = useState("");
  const [contact, setContact] = useState<Contact>({ nombre: "", empresa: "", email: "", telefono: "", descripcion: "" });
  const [errors, setErrors] = useState<string[]>([]);
  const [sent, setSent] = useState(false);

  const goalsOptions = useMemo(() => {
    if (!projectType) return [];
    return [...(GOALS_MAP[projectType] ?? GOALS_MAP.duda), "Otro objetivo"];
  }, [projectType]);

  const canNext = useMemo(() => {
    if (step === 0) return !!projectType;
    if (step === 1) return !!businessType;
    if (step === 2) return goals.length > 0;
    if (step === 3) return !!timing;
    return true;
  }, [step, projectType, businessType, goals, timing]);

  const toggleGoal = (g: string) =>
    setGoals((prev) => (prev.includes(g) ? prev.filter((x) => x !== g) : [...prev, g].slice(0, 4)));

  const next = () => {
    if (!canNext) {
      setErrors(["Selecciona al menos una opción para continuar."]);
      return;
    }
    setErrors([]);
    if (step < 4) setStep(step + 1);
  };
  const back = () => {
    setErrors([]);
    if (step > 0) setStep(step - 1);
  };

  const validateContact = () => {
    const e: string[] = [];
    if (contact.nombre.trim().length < 2) e.push("Indícanos tu nombre.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact.email.trim())) e.push("Revisa tu correo electrónico.");
    if (contact.telefono.replace(/\D/g, "").length < 9) e.push("Indícanos un teléfono de contacto (mín. 9 cifras).");
    setErrors(e);
    return e.length === 0;
  };

  const [sending, setSending] = useState(false);
  const [delivered, setDelivered] = useState(false);
  const [honey, setHoney] = useState("");

  const deliver = async (payload: { projectType: string; businessType: string; goals: string[]; timing: string; contact: Contact }) => {
    if (honey) return; // anti-spam: campo oculto relleno por bots
    setSending(true);
    const m = buildMailto(payload);
    const pt = PROJECT_TYPES.find((p) => p.id === payload.projectType)?.label ?? payload.projectType;
    const bt = BUSINESS_TYPES.find((b) => b.id === payload.businessType)?.label ?? payload.businessType;
    const tm = TIMINGS.find((t) => t.id === payload.timing)?.label ?? payload.timing;
    const res = await sendLead(m.subject, {
      "Nombre": payload.contact.nombre,
      "Empresa": payload.contact.empresa || "—",
      "Email": payload.contact.email,
      "Teléfono": payload.contact.telefono,
      "Qué busca": pt,
      "Tipo de negocio": bt,
      "Objetivos": payload.goals.join(", ") || "—",
      "Plazo": tm,
      "Descripción": payload.contact.descripcion || "—",
      "Origen": "Formulario inteligente · web Modify",
    });
    setSending(false);
    setDelivered(res.ok);
    setSent(true);
    if (!res.ok) window.location.href = m.url; // plan B: abre el gestor de correo con todo preparado
  };

  const submit = () => {
    if (!validateContact()) return;
    deliver({ projectType, businessType, goals, timing, contact });
  };

  const submitFull = () => {
    if (!validateContact()) return;
    const finalGoals = goals.length ? goals : ["Valoración general del proyecto"];
    deliver({ projectType, businessType, goals: finalGoals, timing, contact });
  };

  if (sent) {
    const payload = { projectType, businessType, goals, timing, contact };
    return (
      <div id={id} className="relative overflow-hidden rounded-[28px] border border-[#E5E5E5] bg-white p-7 shadow-[0_30px_80px_-24px_rgba(17,17,17,.18)] md:p-9">
        <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#111111] via-[#111111] to-[#A1A1A6]" />
        <motion.div initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} className="text-center">
          <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-[#F5F5F7]">
            <Check className="h-7 w-7 text-[#111111]" strokeWidth={3} />
          </span>
          <h3 className="font-display mt-5 text-[24px] font-bold text-[#111111]">¡Recibido, {contact.nombre.split(" ")[0] || "gracias"}!</h3>
          <p className="mx-auto mt-2 max-w-[380px] text-[14.5px] leading-relaxed text-[#777777]">
            {delivered
              ? <>Tu solicitud ya está en nuestra bandeja. Te respondemos en menos de 48 h laborables. Si es urgente, escríbenos también por WhatsApp.</>
              : <>No hemos podido enviarla automáticamente, así que hemos abierto tu correo con todo preparado: solo pulsa <strong>enviar</strong>. O escríbenos por WhatsApp.</>}
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-2">
            {[PROJECT_TYPES.find((p) => p.id === projectType)?.label, BUSINESS_TYPES.find((b) => b.id === businessType)?.label, TIMINGS.find((t) => t.id === timing)?.label]
              .filter(Boolean)
              .map((c) => (
                <span key={c} className="rounded-full bg-[#F5F5F7] px-3 py-1.5 text-[12px] font-semibold text-[#111111]">
                  {c}
                </span>
              ))}
          </div>
          <div className="mt-6 grid gap-2.5 sm:grid-cols-2">
            <a
              href={buildMailto(payload).url}
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#111111] px-5 py-3.5 text-[14px] font-semibold text-white hover:bg-[#333333] transition-colors"
            >
              <Mail className="h-4 w-4" /> {delivered ? "Enviar copia por email" : "Abrir email de nuevo"}
            </a>
            <a
              href={buildWhatsApp(payload)}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#22C15E] px-5 py-3.5 text-[14px] font-semibold text-white hover:brightness-95 transition"
            >
              <MessageCircle className="h-4 w-4" /> Enviar por WhatsApp
            </a>
          </div>
          <button onClick={() => setSent(false)} className="mt-4 text-[13px] font-medium text-[#777777] underline underline-offset-4 hover:text-[#111111]">
            Volver y editar respuestas
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div id={id} className="relative overflow-hidden rounded-[28px] border border-[#E5E5E5] bg-white shadow-[0_30px_80px_-24px_rgba(17,17,17,.18)]">
      <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#111111] via-[#111111] to-[#A1A1A6]" />
      <div className="p-6 md:p-8">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#111111]">Respuesta en 24–48 h</p>
            <h3 className="font-display mt-1.5 text-[24px] font-bold leading-tight text-[#111111] md:text-[26px]">
              Cuéntanos qué necesitas.
            </h3>
          </div>
          <span className="hidden shrink-0 rounded-full border border-[#E5E5E5] bg-[#F5F5F7] px-3 py-1.5 text-[12px] font-semibold text-[#111111] sm:block">
            {fullMode ? "Modo completo" : `Paso ${step + 1} de 5`}
          </span>
        </div>

        {!fullMode && (
          <div className="mt-4">
            <div className="flex gap-1.5">
              {[0, 1, 2, 3, 4].map((i) => (
                <div key={i} className="h-1.5 flex-1 overflow-hidden rounded-full bg-[#E5E5E5]">
                  <motion.div
                    className="h-full rounded-full bg-[#111111]"
                    initial={false}
                    animate={{ width: i < step ? "100%" : i === step ? "100%" : "0%" }}
                    transition={{ duration: 0.4 }}
                    style={{ opacity: i <= step ? 1 : 0.2 }}
                  />
                </div>
              ))}
            </div>
            <p className="mt-3 text-[15px] font-semibold text-[#111111]">{STEP_TITLES[step]}</p>
          </div>
        )}

        {errors.length > 0 && (
          <div className="mt-3 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-[13px] font-medium text-red-700">
            {errors.map((e) => (
              <p key={e}>• {e}</p>
            ))}
          </div>
        )}

        {!fullMode ? (
          <div className="mt-4 min-h-[318px]">
            <AnimatePresence mode="wait">
              {step === 0 && (
                <motion.div key="s0" initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} transition={{ duration: 0.28 }} className="grid gap-2.5">
                  {PROJECT_TYPES.map((o) => (
                    <button
                      key={o.id}
                      onClick={() => { setProjectType(o.id); setGoals([]); setErrors([]); }}
                      className={`group flex items-center gap-3.5 rounded-2xl border p-3.5 text-left transition-all ${
                        projectType === o.id
                          ? "border-[#111111] bg-[#F5F5F7] shadow-[0_10px_30px_-12px_rgba(17,17,17,.26)]"
                          : "border-[#E5E5E5] bg-white hover:border-[#D2D2D7] hover:bg-[#F5F5F7]"
                      }`}
                    >
                      <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl transition-colors ${projectType === o.id ? "bg-[#111111] text-white" : "bg-[#F5F5F7] text-[#111111] group-hover:bg-[#E8E8ED]"}`}>
                        <o.icon className="h-5 w-5" />
                      </span>
                      <span className="flex-1">
                        <span className="block text-[14.5px] font-semibold text-[#111111]">{o.label}</span>
                        <span className="block text-[12.5px] text-[#777777]">{o.desc}</span>
                      </span>
                      <span className={`grid h-6 w-6 place-items-center rounded-full border transition-all ${projectType === o.id ? "border-[#111111] bg-[#111111] text-white" : "border-[#D2D2D7] text-transparent"}`}>
                        <Check className="h-3.5 w-3.5" strokeWidth={3} />
                      </span>
                    </button>
                  ))}
                </motion.div>
              )}

              {step === 1 && (
                <motion.div key="s1" initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} transition={{ duration: 0.28 }} className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {BUSINESS_TYPES.map((o) => (
                    <button
                      key={o.id}
                      onClick={() => { setBusinessType(o.id); setErrors([]); }}
                      className={`flex items-center gap-3 rounded-2xl border p-3.5 text-left transition-all ${
                        businessType === o.id
                          ? "border-[#111111] bg-[#F5F5F7] shadow-[0_10px_30px_-12px_rgba(17,17,17,.26)]"
                          : "border-[#E5E5E5] bg-white hover:border-[#D2D2D7] hover:bg-[#F5F5F7]"
                      }`}
                    >
                      <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl ${businessType === o.id ? "bg-[#111111] text-white" : "bg-[#F5F5F7] text-[#111111]"}`}>
                        <o.icon className="h-[18px] w-[18px]" />
                      </span>
                      <span className="text-[13.5px] font-semibold leading-snug text-[#111111]">{o.label}</span>
                    </button>
                  ))}
                </motion.div>
              )}

              {step === 2 && (
                <motion.div key="s2" initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} transition={{ duration: 0.28 }}>
                  <p className="mb-3 rounded-xl bg-[#F5F5F7] px-3.5 py-2.5 text-[12.5px] leading-relaxed text-[#777777]">
                    Opciones adaptadas a <strong className="text-[#111111]">{PROJECT_TYPES.find((p) => p.id === projectType)?.label}</strong>. Elige hasta 4.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {goalsOptions.map((g) => {
                      const active = goals.includes(g);
                      return (
                        <button
                          key={g}
                          onClick={() => { toggleGoal(g); setErrors([]); }}
                          className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2.5 text-[13.5px] font-medium transition-all ${
                            active
                              ? "border-[#111111] bg-[#111111] text-white shadow-lg"
                              : "border-[#E5E5E5] bg-white text-[#111111] hover:border-[#111111]"
                          }`}
                        >
                          {active && <Check className="h-3.5 w-3.5" strokeWidth={3} />}
                          {g}
                        </button>
                      );
                    })}
                  </div>
                  {goals.length > 0 && <p className="mt-3 text-[12.5px] font-medium text-[#111111]">{goals.length} seleccionado(s)</p>}
                </motion.div>
              )}

              {step === 3 && (
                <motion.div key="s3" initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} transition={{ duration: 0.28 }} className="grid gap-2.5 sm:grid-cols-2">
                  {TIMINGS.map((o) => (
                    <button
                      key={o.id}
                      onClick={() => { setTiming(o.id); setErrors([]); }}
                      className={`flex flex-col items-start gap-2 rounded-2xl border p-4 text-left transition-all ${
                        timing === o.id
                          ? "border-[#111111] bg-[#F5F5F7] shadow-[0_10px_30px_-12px_rgba(17,17,17,.26)]"
                          : "border-[#E5E5E5] bg-white hover:border-[#D2D2D7]"
                      }`}
                    >
                      <span className={`grid h-10 w-10 place-items-center rounded-xl ${timing === o.id ? "bg-[#111111] text-white" : "bg-[#F5F5F7] text-[#111111]"}`}>
                        <o.icon className="h-5 w-5" />
                      </span>
                      <span className="text-[14px] font-semibold text-[#111111]">{o.label}</span>
                      <span className="text-[12.5px] text-[#777777]">{o.desc}</span>
                    </button>
                  ))}
                </motion.div>
              )}

              {step === 4 && (
                <motion.div key="s4" initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} transition={{ duration: 0.28 }} className="grid gap-3">
                  <div className="grid gap-3 sm:grid-cols-2">
                    <label className="block">
                      <span className="mb-1.5 block text-[12.5px] font-semibold text-[#111111]">Nombre *</span>
                      <input name="name" autoComplete="name" aria-label="Nombre" value={contact.nombre} onChange={(e) => setContact({ ...contact, nombre: e.target.value })} placeholder="Tu nombre" className="w-full rounded-xl border border-[#E5E5E5] bg-[#F5F5F7] px-4 py-3 text-[14px] outline-none placeholder:text-[#86868B] focus:border-[#111111] focus:bg-white focus:ring-4 focus:ring-[#111111]/10" />
                    </label>
                    <label className="block">
                      <span className="mb-1.5 block text-[12.5px] font-semibold text-[#111111]">Empresa</span>
                      <input name="org" autoComplete="organization" aria-label="Empresa" value={contact.empresa} onChange={(e) => setContact({ ...contact, empresa: e.target.value })} placeholder="Nombre del negocio" className="w-full rounded-xl border border-[#E5E5E5] bg-[#F5F5F7] px-4 py-3 text-[14px] outline-none placeholder:text-[#86868B] focus:border-[#111111] focus:bg-white focus:ring-4 focus:ring-[#111111]/10" />
                    </label>
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <label className="block">
                      <span className="mb-1.5 block text-[12.5px] font-semibold text-[#111111]">Correo electrónico *</span>
                      <input type="email" name="email" autoComplete="email" inputMode="email" aria-label="Correo electrónico" value={contact.email} onChange={(e) => setContact({ ...contact, email: e.target.value })} placeholder="hola@tunegocio.com" className="w-full rounded-xl border border-[#E5E5E5] bg-[#F5F5F7] px-4 py-3 text-[14px] outline-none placeholder:text-[#86868B] focus:border-[#111111] focus:bg-white focus:ring-4 focus:ring-[#111111]/10" />
                    </label>
                    <label className="block">
                      <span className="mb-1.5 block text-[12.5px] font-semibold text-[#111111]">Teléfono</span>
                      <input type="tel" name="tel" autoComplete="tel" inputMode="tel" aria-label="Teléfono" value={contact.telefono} onChange={(e) => setContact({ ...contact, telefono: e.target.value })} placeholder="600 123 456" className="w-full rounded-xl border border-[#E5E5E5] bg-[#F5F5F7] px-4 py-3 text-[14px] outline-none placeholder:text-[#86868B] focus:border-[#111111] focus:bg-white focus:ring-4 focus:ring-[#111111]/10" />
                    </label>
                  </div>
                  <label className="block">
                    <span className="mb-1.5 block text-[12.5px] font-semibold text-[#111111]">Descripción del proyecto *</span>
                    <textarea aria-label="Descripción del proyecto" value={contact.descripcion} onChange={(e) => setContact({ ...contact, descripcion: e.target.value })} rows={3} placeholder="Ej.: Tengo una peluquería y quiero web con reservas online y recordatorios por WhatsApp…" className="w-full resize-none rounded-xl border border-[#E5E5E5] bg-[#F5F5F7] px-4 py-3 text-[14px] outline-none placeholder:text-[#86868B] focus:border-[#111111] focus:bg-white focus:ring-4 focus:ring-[#111111]/10" />
                  </label>
                  <input type="text" name="website" tabIndex={-1} autoComplete="off" value={honey} onChange={(e) => setHoney(e.target.value)} className="absolute -left-[9999px] h-0 w-0 opacity-0" aria-hidden="true" />
                  <p className="text-[12px] leading-relaxed text-[#777777]">
                    Al enviar aceptas que usemos tus datos solo para preparar tu propuesta. Escríbenos también a <a className="font-semibold text-[#111111]" href={`mailto:${EMAIL}`}>{EMAIL}</a>.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ) : (
          <div className="mt-4 grid gap-3">
            <div className="grid gap-3 sm:grid-cols-2">
              <label className="block">
                <span className="mb-1.5 block text-[12.5px] font-semibold">Tipo de proyecto *</span>
                <select value={projectType} onChange={(e) => { setProjectType(e.target.value); setGoals([]); }} className="w-full rounded-xl border border-[#E5E5E5] bg-[#F5F5F7] px-3.5 py-3 text-[14px] outline-none focus:border-[#111111]">
                  <option value="">Selecciona…</option>
                  {PROJECT_TYPES.map((p) => <option key={p.id} value={p.id}>{p.label}</option>)}
                </select>
              </label>
              <label className="block">
                <span className="mb-1.5 block text-[12.5px] font-semibold">Tipo de negocio *</span>
                <select value={businessType} onChange={(e) => setBusinessType(e.target.value)} className="w-full rounded-xl border border-[#E5E5E5] bg-[#F5F5F7] px-3.5 py-3 text-[14px] outline-none focus:border-[#111111]">
                  <option value="">Selecciona…</option>
                  {BUSINESS_TYPES.map((b) => <option key={b.id} value={b.id}>{b.label}</option>)}
                </select>
              </label>
            </div>
            <label className="block">
              <span className="mb-1.5 block text-[12.5px] font-semibold">Plazo *</span>
              <select value={timing} onChange={(e) => setTiming(e.target.value)} className="w-full rounded-xl border border-[#E5E5E5] bg-[#F5F5F7] px-3.5 py-3 text-[14px] outline-none focus:border-[#111111]">
                <option value="">Selecciona…</option>
                {TIMINGS.map((t) => <option key={t.id} value={t.id}>{t.label}</option>)}
              </select>
            </label>
            <div className="grid gap-3 sm:grid-cols-2">
              <input name="name" autoComplete="name" aria-label="Nombre" value={contact.nombre} onChange={(e) => setContact({ ...contact, nombre: e.target.value })} placeholder="Nombre *" className="w-full rounded-xl border border-[#E5E5E5] bg-[#F5F5F7] px-4 py-3 text-[14px] outline-none placeholder:text-[#86868B] focus:border-[#111111]" />
              <input name="org" autoComplete="organization" aria-label="Empresa" value={contact.empresa} onChange={(e) => setContact({ ...contact, empresa: e.target.value })} placeholder="Empresa" className="w-full rounded-xl border border-[#E5E5E5] bg-[#F5F5F7] px-4 py-3 text-[14px] outline-none placeholder:text-[#86868B] focus:border-[#111111]" />
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <input type="email" name="email" autoComplete="email" inputMode="email" aria-label="Correo electrónico" value={contact.email} onChange={(e) => setContact({ ...contact, email: e.target.value })} placeholder="Email *" className="w-full rounded-xl border border-[#E5E5E5] bg-[#F5F5F7] px-4 py-3 text-[14px] outline-none placeholder:text-[#86868B] focus:border-[#111111]" />
              <input type="tel" name="tel" autoComplete="tel" inputMode="tel" aria-label="Teléfono" value={contact.telefono} onChange={(e) => setContact({ ...contact, telefono: e.target.value })} placeholder="Teléfono" className="w-full rounded-xl border border-[#E5E5E5] bg-[#F5F5F7] px-4 py-3 text-[14px] outline-none placeholder:text-[#86868B] focus:border-[#111111]" />
            </div>
            <textarea aria-label="Descripción del proyecto" value={contact.descripcion} onChange={(e) => setContact({ ...contact, descripcion: e.target.value })} rows={3} placeholder="Describe tu proyecto *" className="w-full resize-none rounded-xl border border-[#E5E5E5] bg-[#F5F5F7] px-4 py-3 text-[14px] outline-none placeholder:text-[#86868B] focus:border-[#111111]" />
          </div>
        )}

        {/* actions */}
        <div className="mt-5 flex items-center gap-2.5">
          {!fullMode ? (
            <>
              {step > 0 && (
                <button onClick={back} className="inline-flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-2xl border border-[#E5E5E5] text-[#111111] transition hover:bg-[#F5F5F7]" aria-label="Volver atrás">
                  <ArrowLeft className="h-5 w-5" />
                </button>
              )}
              {step < 4 ? (
                <button
                  onClick={next}
                  disabled={!canNext}
                  className={`group inline-flex h-[52px] flex-1 items-center justify-center gap-2 rounded-2xl text-[15px] font-semibold transition-all ${
                    canNext ? "bg-[#111111] text-white hover:bg-[#333333] hover:shadow-[0_16px_40px_-12px_rgba(17,17,17,.22)]" : "cursor-not-allowed bg-[#E5E5E5] text-[#86868B]"
                  }`}
                >
                  Continuar <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </button>
              ) : (
                <button onClick={submit} disabled={sending} className="group inline-flex h-[52px] flex-1 disabled:opacity-70 items-center justify-center gap-2 rounded-2xl bg-[#111111] text-[15px] font-semibold text-white transition-all hover:bg-[#333333] hover:shadow-[0_16px_40px_-12px_rgba(17,17,17,.26)]">
                  {sending ? <>Enviando… <Loader2 className="h-4 w-4 animate-spin" /></> : <>Solicitar propuesta <Send className="h-4 w-4" /></>}
                </button>
              )}
            </>
          ) : (
            <button onClick={submitFull} disabled={sending} className="inline-flex h-[52px] flex-1 disabled:opacity-70 items-center justify-center gap-2 rounded-2xl bg-[#111111] text-[15px] font-semibold text-white transition-all hover:bg-[#333333]">
              {sending ? <>Enviando… <Loader2 className="h-4 w-4 animate-spin" /></> : <>Solicitar propuesta <Send className="h-4 w-4" /></>}
            </button>
          )}
        </div>

        <button
          onClick={() => { setFullMode(!fullMode); setErrors([]); }}
          className="mx-auto mt-3.5 block text-[13px] font-medium text-[#777777] underline underline-offset-4 decoration-[#111111]/20 hover:text-[#111111]"
        >
          {fullMode ? "← Volver al formulario por pasos" : "Prefiero rellenar el formulario completo"}
        </button>
      </div>
    </div>
  );
}
