import {
  ArrowRight,
  BookOpen,
  CalendarCheck,
  CalendarDays,
  Check,
  Clock,
  Home,
  MapPin,
  Menu,
  Phone,
  Send,
  Sun,
  Users,
} from "lucide-react";
import { DesktopDevice, DeviceStage, FloatTag, MiniMap, PhoneDevice, Photo, Rise, ScaledScreen, WhatsAppGlyph } from "./Devices";
import { BrowserFrame, WebServicesMini } from "./Mockups";

/* =====================================================================
   CASA BRAVA — Restaurante mediterráneo
   ===================================================================== */
const CB = { navy: "#10233A", terra: "#B5562F", sand: "#F7F2EA", gold: "#E9C894" };

const DISHES = [
  { id: 28503612, name: "Arroz del senyoret", desc: "Marisco pelado y fumet de roca", price: "19 €", pos: "50% 58%" },
  { id: 33136838, name: "Pulpo a la brasa", desc: "Hummus ahumado y pimentón", price: "21 €", pos: "50% 45%" },
  { id: 30882828, name: "Burrata y tomate", desc: "Tomate de la huerta y albahaca", price: "14 €", pos: "50% 55%" },
];

function CasaBravaDesktop() {
  return (
    <div className="relative h-full w-full font-[Inter]" style={{ background: CB.sand, color: CB.navy }}>
      {/* HERO */}
      <div className="relative h-[430px] overflow-hidden">
        <Photo id={12419160} w={1280} pos="62% 72%" className="absolute inset-0 h-full w-full" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(17,17,17,.95)_0%,rgba(17,17,17,.82)_32%,rgba(17,17,17,.28)_60%,rgba(17,17,17,0)_82%)]" />
        <div className="absolute inset-x-0 top-0 h-[130px] bg-gradient-to-b from-[rgba(17,17,17,.55)] to-transparent" />

        {/* navegación */}
        <div className="relative flex h-[76px] items-center justify-between px-[56px] text-white">
          <div className="leading-none">
            <p className="font-serif-accent text-[34px] italic">Casa Brava</p>
            <p className="mt-[4px] text-[9.5px] font-semibold uppercase tracking-[0.44em] text-white/55">Cocina mediterránea</p>
          </div>
          <nav className="flex items-center gap-[34px] text-[14px] font-medium text-white/75">
            <span className="relative text-white">
              Inicio
              <i className="absolute -bottom-[8px] left-1/2 block h-[2px] w-[18px] -translate-x-1/2 rounded-full" style={{ background: CB.gold }} />
            </span>
            <span>Carta</span>
            <span>Reservas</span>
            <span>Nosotros</span>
            <span>Contacto</span>
          </nav>
          <div className="flex items-center gap-[18px]">
            <span className="flex items-center gap-[8px] text-[14px] font-medium text-white/85">
              <Phone className="h-[15px] w-[15px]" /> 965 12 34 56
            </span>
            <span className="rounded-full bg-[#F4E9D8] px-[22px] py-[11px] text-[14px] font-semibold" style={{ color: CB.navy }}>
              Reservar mesa
            </span>
          </div>
        </div>

        {/* titular */}
        <div className="relative px-[56px] pt-[24px] text-white">
          <p className="flex items-center gap-[12px] text-[12px] font-semibold uppercase tracking-[0.32em]" style={{ color: CB.gold }}>
            <i className="block h-px w-[34px]" style={{ background: CB.gold }} /> Arroces · Pescado de lonja · Terraza
          </p>
          <h1 className="font-serif-accent mt-[14px] text-[66px] leading-[0.98]">
            Sabor a mar,
            <br />
            <em>cocina de temporada.</em>
          </h1>
          <p className="mt-[14px] text-[16.5px] text-white/75">Producto local y arroces al punto, frente al Mediterráneo.</p>
          <div className="mt-[20px] flex gap-[12px]">
            <span className="rounded-full bg-[#F4E9D8] px-[26px] py-[13px] text-[15px] font-semibold" style={{ color: CB.navy }}>
              Reservar mesa
            </span>
            <span className="rounded-full border border-white/40 px-[26px] py-[13px] text-[15px] font-semibold">Ver la carta</span>
          </div>
        </div>
      </div>

      {/* RESERVA */}
      <div className="absolute left-[56px] right-[56px] top-[384px] z-10 flex items-center rounded-[20px] bg-white p-[10px] shadow-[0_30px_60px_-22px_rgba(17,17,17,.26)]">
        {[
          { k: "Fecha", v: "Sáb, 14 de junio", Icon: CalendarDays },
          { k: "Hora", v: "21:00", Icon: Clock },
          { k: "Personas", v: "4 personas", Icon: Users },
          { k: "Zona", v: "Terraza · vista al mar", Icon: Sun },
        ].map(({ k, v, Icon }) => (
          <div key={k} className="flex flex-1 items-center gap-[12px] border-r border-[#10233A]/10 px-[18px] py-[6px]">
            <span className="grid h-[42px] w-[42px] place-items-center rounded-[12px] bg-[#F4EEE4]" style={{ color: CB.terra }}>
              <Icon className="h-[19px] w-[19px]" />
            </span>
            <span>
              <span className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#86868B]">{k}</span>
              <span className="block text-[15.5px] font-semibold">{v}</span>
            </span>
          </div>
        ))}
        <span className="ml-[10px] flex h-[60px] items-center gap-[8px] rounded-[14px] px-[28px] text-[15px] font-semibold text-white" style={{ background: CB.terra }}>
          Buscar mesa <ArrowRight className="h-[17px] w-[17px]" />
        </span>
      </div>

      {/* CARTA + CONTACTO */}
      <div className="px-[56px] pt-[72px]">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-[11.5px] font-semibold uppercase tracking-[0.3em]" style={{ color: CB.terra }}>La carta</p>
            <h2 className="font-serif-accent mt-[4px] text-[40px] leading-none">Hoy en cocina</h2>
          </div>
          <div className="flex gap-[8px] text-[13.5px] font-medium">
            <span className="rounded-full px-[16px] py-[8px] text-white" style={{ background: CB.navy }}>Entrantes</span>
            {["Arroces", "Pescados", "Postres"].map((t) => (
              <span key={t} className="rounded-full border border-[#10233A]/15 px-[16px] py-[8px]">{t}</span>
            ))}
          </div>
        </div>
        <div className="mt-[16px] grid grid-cols-[1fr_1fr_1fr_1.08fr] gap-[18px]">
          {DISHES.map((d) => (
            <div key={d.id} className="overflow-hidden rounded-[18px] bg-white shadow-[0_16px_32px_-20px_rgba(17,17,17,.22)]">
              <Photo id={d.id} w={480} pos={d.pos} className="h-[128px] w-full" />
              <div className="px-[14px] py-[11px]">
                <div className="flex items-baseline justify-between gap-2">
                  <p className="text-[15.5px] font-semibold">{d.name}</p>
                  <p className="font-serif-accent text-[21px]" style={{ color: CB.terra }}>{d.price}</p>
                </div>
                <p className="mt-[2px] text-[12.5px] text-[#777777]">{d.desc}</p>
              </div>
            </div>
          ))}
          <div className="relative overflow-hidden rounded-[18px] p-[16px] text-white" style={{ background: CB.navy }}>
            <p className="text-[11px] font-semibold uppercase tracking-[0.26em]" style={{ color: CB.gold }}>Contacto</p>
            <p className="mt-[6px] text-[16.5px] font-semibold leading-tight">Paseo del Mar, 12 · Alicante</p>
            <p className="mt-[8px] flex items-center gap-[7px] text-[12.5px] text-white/75"><Clock className="h-[13px] w-[13px]" /> Mar–Dom · 13:00–16:00 · 20:00–23:30</p>
            <p className="mt-[4px] flex items-center gap-[7px] text-[12.5px] text-white/75"><Phone className="h-[13px] w-[13px]" /> 965 12 34 56</p>
            <MiniMap dark className="mt-[10px] h-[62px] rounded-[10px]" />
          </div>
        </div>
      </div>

      {/* WhatsApp */}
      <span className="absolute bottom-[20px] right-[20px] grid h-[54px] w-[54px] place-items-center rounded-full bg-[#25D366] text-white shadow-[0_14px_30px_-8px_rgba(37,211,102,.7)]">
        <WhatsAppGlyph className="h-[28px] w-[28px]" />
      </span>
    </div>
  );
}

function CasaBravaMobile() {
  return (
    <div className="relative h-full w-full font-[Inter]" style={{ background: CB.sand, color: CB.navy }}>
      <div className="relative h-[372px] overflow-hidden">
        <Photo id={36237503} w={600} pos="50% 62%" className="absolute inset-0 h-full w-full" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(17,17,17,.3)_0%,rgba(17,17,17,0)_32%,rgba(17,17,17,.12)_55%,rgba(17,17,17,.88)_100%)]" />
        <div className="absolute inset-x-0 top-[56px] flex items-center justify-between px-[22px] text-white">
          <p className="font-serif-accent text-[29px] italic leading-none">Casa Brava</p>
          <span className="grid h-[40px] w-[40px] place-items-center rounded-full bg-white/15 ring-1 ring-white/25">
            <Menu className="h-[19px] w-[19px]" />
          </span>
        </div>
        <div className="absolute inset-x-0 bottom-[56px] px-[22px] text-white">
          <p className="text-[11px] font-semibold uppercase tracking-[0.3em]" style={{ color: CB.gold }}>Terraza frente al mar</p>
          <p className="font-serif-accent mt-[6px] text-[42px] leading-[0.96]">
            Sabor a mar,
            <br />
            <em>cocina de temporada.</em>
          </p>
        </div>
      </div>

      <div className="relative z-10 mx-[16px] -mt-[38px] rounded-[24px] bg-white p-[18px] shadow-[0_24px_50px_-20px_rgba(17,17,17,.24)]">
        <div className="flex items-center justify-between">
          <p className="text-[18px] font-semibold">Reserva tu mesa</p>
          <span className="rounded-full bg-[#E9F8EF] px-[10px] py-[4px] text-[11px] font-semibold text-[#14854A]">Confirmación al instante</span>
        </div>
        <div className="mt-[14px] grid grid-cols-4 gap-[8px]">
          {[
            ["Vie", "13"],
            ["Sáb", "14"],
            ["Dom", "15"],
            ["Mar", "17"],
          ].map(([d, n], i) => (
            <div key={n} className={`rounded-[14px] py-[8px] text-center ${i === 1 ? "text-white" : "bg-[#F4EEE4]"}`} style={i === 1 ? { background: CB.navy } : undefined}>
              <p className="text-[11px] font-medium opacity-70">{d}</p>
              <p className="text-[18px] font-semibold leading-tight">{n}</p>
            </div>
          ))}
        </div>
        <div className="mt-[10px] flex gap-[8px]">
          {["20:30", "21:00", "21:30", "22:00"].map((t, i) => (
            <span
              key={t}
              className={`flex-1 rounded-full py-[8px] text-center text-[13px] font-semibold ${i === 1 ? "text-white" : "border border-[#10233A]/12"}`}
              style={i === 1 ? { background: CB.terra } : undefined}
            >
              {t}
            </span>
          ))}
        </div>
        <div className="mt-[10px] flex items-center justify-between rounded-[14px] px-[14px] py-[10px]" style={{ background: CB.sand }}>
          <span className="flex items-center gap-[8px] text-[14px] font-medium"><Users className="h-[16px] w-[16px]" /> Personas</span>
          <span className="flex items-center gap-[14px] text-[15px] font-semibold">
            <i className="not-italic text-[#10233A]/40">−</i> 4 <i className="not-italic">+</i>
          </span>
        </div>
        <span className="mt-[12px] flex h-[50px] items-center justify-center rounded-[14px] text-[15px] font-semibold text-white" style={{ background: CB.navy }}>
          Confirmar reserva
        </span>
      </div>

      <div className="mt-[18px] px-[16px]">
        <div className="flex items-center justify-between">
          <p className="text-[16px] font-semibold">Destacados de la carta</p>
          <p className="text-[13px] font-semibold" style={{ color: CB.terra }}>Ver todo</p>
        </div>
        <div className="mt-[10px] flex gap-[10px]">
          {DISHES.slice(0, 2).map((d) => (
            <div key={d.id} className="w-[178px] shrink-0 overflow-hidden rounded-[16px] bg-white shadow-[0_12px_26px_-18px_rgba(17,17,17,.24)]">
              <Photo id={d.id} w={480} pos={d.pos} className="h-[96px] w-full" />
              <div className="flex items-baseline justify-between px-[10px] py-[8px]">
                <p className="text-[13px] font-semibold">{d.name.split(" ").slice(0, 2).join(" ")}</p>
                <p className="font-serif-accent text-[16px]" style={{ color: CB.terra }}>{d.price}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="absolute inset-x-[12px] bottom-[20px] z-20 flex items-center justify-around rounded-[22px] bg-white py-[10px] shadow-[0_14px_34px_-14px_rgba(17,17,17,.24)] ring-1 ring-[#10233A]/[.06]">
        {[
          { Icon: Home, t: "Inicio" },
          { Icon: BookOpen, t: "Carta" },
          { Icon: CalendarCheck, t: "Reservar", active: true },
          { Icon: MapPin, t: "Cómo llegar" },
        ].map(({ Icon, t, active }) => (
          <span key={t} className="flex flex-col items-center gap-[3px] text-[10.5px] font-semibold" style={{ color: active ? CB.terra : "rgba(16,35,58,.5)" }}>
            <Icon className="h-[19px] w-[19px]" />
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}

/* Casa Brava + web de servicios (Climasur), todo en 3D con el mismo movimiento que el resto */
export function CasaBravaClimasurShowcase() {
  return (
    <DeviceStage label="Maqueta ilustrativa: web de un restaurante mediterráneo con reservas y carta, en ordenador y móvil, junto a la web de una empresa de servicios">
      <div className="relative aspect-[100/104] [transform-style:preserve-3d]">
        <div className="pointer-events-none absolute left-[10%] top-[10%] h-[60%] w-[76%] rounded-full bg-[#E8E8ED] blur-[60px]" style={{ transform: "translateZ(-180px)" }} />
        <div className="pointer-events-none absolute bottom-[4%] left-[8%] h-[5%] w-[66%] rounded-[50%] bg-[#111111]/20 blur-[18px]" style={{ transform: "translateZ(-180px)" }} />

        <DesktopDevice url="casabrava.es" className="absolute left-0 top-[2%] w-[84%]" style={{ transform: "rotateY(9deg)" }}>
          <CasaBravaDesktop />
        </DesktopDevice>

        <div className="absolute right-[1%] top-[16%] w-[25%]" style={{ transform: "rotateY(-12deg) translateZ(60px)" }}>
          <Rise delay={0.18} y={36}>
            <PhoneDevice statusLight>
              <CasaBravaMobile />
            </PhoneDevice>
          </Rise>
        </div>

        <div className="absolute bottom-[1%] left-[3%] w-[44%]" style={{ transform: "rotateY(7deg) translateZ(80px)" }}>
          <Rise delay={0.3} y={34}>
            <div className="rounded-[18px] shadow-[0_34px_60px_-26px_rgba(17,17,17,.34)]">
              <ScaledScreen width={250} height={300}>
                <div className="w-[250px]">
                  <BrowserFrame url="climasur.es" className="!rounded-[18px]">
                    <WebServicesMini />
                  </BrowserFrame>
                </div>
              </ScaledScreen>
            </div>
          </Rise>
        </div>

        <FloatTag
          className="right-[1%] top-[-1%] hidden sm:block"
          style={{ transform: "translateZ(90px)" }}
          icon={<Check className="h-4 w-4" strokeWidth={3} />}
          iconClass="bg-[#22C15E]"
          title="Reserva confirmada"
          text="Mesa para 4 · Sáb 21:00"
        />
      </div>
    </DeviceStage>
  );
}

export function CasaBravaShowcase() {
  return (
    <DeviceStage label="Maqueta ilustrativa: web de un restaurante mediterráneo con reservas, carta y contacto, en ordenador y móvil">
      <div className="relative aspect-[100/74] [transform-style:preserve-3d]">
        <div className="pointer-events-none absolute left-[10%] top-[12%] h-[66%] w-[76%] rounded-full bg-[#E8E8ED] blur-[60px]" style={{ transform: "translateZ(-180px)" }} />
        <div className="pointer-events-none absolute bottom-[5%] left-[8%] h-[7%] w-[66%] rounded-[50%] bg-[#111111]/25 blur-[18px]" style={{ transform: "translateZ(-180px)" }} />

        <DesktopDevice url="casabrava.es" className="absolute left-0 top-[3%] w-[84%]" style={{ transform: "rotateY(9deg)" }}>
          <CasaBravaDesktop />
        </DesktopDevice>

        <div className="absolute right-[1%] top-[23%] w-[25%]" style={{ transform: "rotateY(-12deg) translateZ(60px)" }}>
          <Rise delay={0.18} y={36}>
            <PhoneDevice statusLight>
              <CasaBravaMobile />
            </PhoneDevice>
          </Rise>
        </div>

        <FloatTag
          className="right-[1%] top-[0%] hidden sm:block"
          style={{ transform: "translateZ(90px)" }}
          icon={<Check className="h-4 w-4" strokeWidth={3} />}
          iconClass="bg-[#22C15E]"
          title="Reserva confirmada"
          text="Mesa para 4 · Sáb 21:00"
        />
      </div>
    </DeviceStage>
  );
}

/* =====================================================================
   NORA STUDIO — Peluquería y estética (MODIFY WEB)
   ===================================================================== */
const NS = { ink: "#111111", caramel: "#C08A5B", cream: "#FBF8F4", soft: "#F5F0EA" };

function NoraLogo({ size = 24 }: { size?: number }) {
  return (
    <p className="font-display font-semibold tracking-[-0.03em]" style={{ fontSize: size, color: NS.ink }}>
      nora<span style={{ color: NS.caramel }}>.</span>studio
    </p>
  );
}

function NoraDesktop() {
  return (
    <div className="relative h-full w-full font-[Inter]" style={{ background: NS.cream, color: NS.ink }}>
      {/* navegación */}
      <div className="flex h-[76px] items-center justify-between border-b border-[#E5E5E5] bg-white px-[56px]">
        <NoraLogo />
        <nav className="flex items-center gap-[32px] text-[14px] font-medium text-[#111111]/65">
          <span className="text-[#111111]">Servicios</span>
          <span>Precios</span>
          <span>Equipo</span>
          <span>Galería</span>
          <span>Contacto</span>
        </nav>
        <div className="flex items-center gap-[10px]">
          <span className="flex items-center gap-[7px] rounded-full border border-[#25D366]/45 px-[16px] py-[10px] text-[13.5px] font-semibold text-[#128C4B]">
            <WhatsAppGlyph className="h-[16px] w-[16px]" /> WhatsApp
          </span>
          <span className="rounded-full px-[22px] py-[11px] text-[14px] font-semibold text-white" style={{ background: NS.ink }}>
            Reservar cita
          </span>
        </div>
      </div>

      {/* hero */}
      <div className="grid grid-cols-[1.02fr_.98fr] gap-[44px] px-[56px] pt-[40px]">
        <div className="pt-[16px]">
          <p className="inline-flex items-center gap-[8px] rounded-full bg-white px-[14px] py-[7px] text-[12.5px] font-semibold text-[#111111]/70 ring-1 ring-[#E5E5E5]">
            <i className="block h-[7px] w-[7px] rounded-full bg-[#22C15E]" /> Abierto hoy · 9:30 – 20:00
          </p>
          <h1 className="font-display mt-[18px] text-[54px] font-bold leading-[1.03] tracking-[-0.035em]">
            Tu mejor versión,
            <br />
            con cita en <span className="font-serif-accent font-normal italic" style={{ color: NS.caramel }}>1 minuto.</span>
          </h1>
          <p className="mt-[16px] max-w-[470px] text-[16.5px] leading-[1.6] text-[#111111]/65">
            Cortes, color y tratamientos con productos profesionales. Reserva online o escríbenos por WhatsApp.
          </p>
          <div className="mt-[24px] flex gap-[12px]">
            <span className="flex items-center gap-[8px] rounded-full px-[26px] py-[15px] text-[15px] font-semibold text-white" style={{ background: NS.ink }}>
              <CalendarCheck className="h-[17px] w-[17px]" /> Reservar cita
            </span>
            <span className="flex items-center gap-[8px] rounded-full bg-[#25D366] px-[24px] py-[15px] text-[15px] font-semibold text-white">
              <WhatsAppGlyph className="h-[18px] w-[18px]" /> Escríbenos
            </span>
          </div>
          <div className="mt-[26px] flex gap-[26px] text-[13.5px] font-medium text-[#111111]/70">
            <span className="flex items-center gap-[7px]"><MapPin className="h-[16px] w-[16px]" style={{ color: NS.caramel }} /> C/ Colón, 24 · Valencia</span>
            <span className="flex items-center gap-[7px]"><Phone className="h-[15px] w-[15px]" style={{ color: NS.caramel }} /> 961 23 45 67</span>
          </div>
        </div>

        <div className="relative">
          <Photo id={5368632} w={800} pos="50% 28%" className="h-[392px] w-full rounded-[28px]" />
          <div className="absolute right-[18px] top-[18px] flex items-center gap-[8px] rounded-full bg-white px-[14px] py-[9px] text-[13px] font-semibold shadow-[0_12px_28px_-12px_rgba(17,17,17,.22)]">
            <span className="grid h-[22px] w-[22px] place-items-center rounded-full bg-[#22C15E] text-white"><Check className="h-[13px] w-[13px]" strokeWidth={3} /></span>
            Cita confirmada por WhatsApp
          </div>
          <div className="absolute -left-[40px] bottom-[-24px] w-[300px] rounded-[20px] bg-white p-[16px] shadow-[0_30px_60px_-22px_rgba(17,17,17,.24)]">
            <p className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#111111]/45">Reserva online</p>
            <p className="mt-[4px] text-[16px] font-semibold">Corte + peinado · 45 min</p>
            <div className="mt-[10px] flex gap-[6px]">
              {["16:00", "17:30", "18:15"].map((t, i) => (
                <span key={t} className={`flex-1 rounded-[10px] py-[8px] text-center text-[13px] font-semibold ${i === 1 ? "text-white" : ""}`} style={{ background: i === 1 ? NS.ink : NS.soft }}>
                  {t}
                </span>
              ))}
            </div>
            <span className="mt-[10px] flex h-[42px] items-center justify-center rounded-[12px] bg-[#111111] text-[14px] font-semibold text-white">Confirmar · Jueves 12</span>
          </div>
        </div>
      </div>

      {/* reservas · formulario · ubicación */}
      <div className="mt-[46px] grid grid-cols-3 gap-[18px] px-[56px]">
        <div className="rounded-[22px] bg-white p-[18px] shadow-[0_16px_36px_-24px_rgba(17,17,17,.18)] ring-1 ring-[#E5E5E5]">
          <div className="flex items-center gap-[12px]">
            <span className="grid h-[40px] w-[40px] place-items-center rounded-[12px] bg-[#F5F5F7] text-[#111111]"><CalendarDays className="h-[19px] w-[19px]" /></span>
            <span>
              <span className="block text-[16px] font-semibold">Reserva online</span>
              <span className="block text-[12.5px] text-[#111111]/55">Elige servicio, día y hora</span>
            </span>
          </div>
          <div className="mt-[14px] grid grid-cols-7 gap-[6px] text-center text-[12px] font-semibold">
            {["L", "M", "X", "J", "V", "S", "D"].map((d) => (
              <span key={d} className="text-[#111111]/40">{d}</span>
            ))}
            {[9, 10, 11, 12, 13, 14, 15].map((n) => (
              <span
                key={n}
                className={`rounded-[9px] py-[7px] ${n === 12 ? "text-white" : n === 15 ? "text-[#111111]/25" : ""}`}
                style={{ background: n === 12 ? NS.ink : n === 15 ? "transparent" : NS.soft }}
              >
                {n}
              </span>
            ))}
          </div>
        </div>
        <div className="rounded-[22px] bg-white p-[18px] shadow-[0_16px_36px_-24px_rgba(17,17,17,.18)] ring-1 ring-[#E5E5E5]">
          <div className="flex items-center gap-[12px]">
            <span className="grid h-[40px] w-[40px] place-items-center rounded-[12px] bg-[#FFF4EA]" style={{ color: NS.caramel }}><Send className="h-[18px] w-[18px]" /></span>
            <span>
              <span className="block text-[16px] font-semibold">Formulario de contacto</span>
              <span className="block text-[12.5px] text-[#111111]/55">Te respondemos en el día</span>
            </span>
          </div>
          <div className="mt-[14px] grid grid-cols-2 gap-[8px] text-[12.5px] text-[#111111]/45">
            <span className="rounded-[10px] px-[12px] py-[9px]" style={{ background: NS.soft }}>Nombre</span>
            <span className="rounded-[10px] px-[12px] py-[9px]" style={{ background: NS.soft }}>Teléfono</span>
            <span className="col-span-2 flex items-center justify-between rounded-[10px] py-[9px] pl-[12px] pr-[6px]" style={{ background: NS.soft }}>
              ¿Qué te gustaría hacerte?
              <span className="rounded-[8px] px-[12px] py-[5px] text-[12px] font-semibold text-white" style={{ background: NS.ink }}>Enviar</span>
            </span>
          </div>
        </div>
        <div className="rounded-[22px] bg-white p-[18px] shadow-[0_16px_36px_-24px_rgba(17,17,17,.18)] ring-1 ring-[#E5E5E5]">
          <div className="flex items-center gap-[12px]">
            <span className="grid h-[40px] w-[40px] place-items-center rounded-[12px] bg-[#FDECEC] text-[#E5484D]"><MapPin className="h-[19px] w-[19px]" /></span>
            <span>
              <span className="block text-[16px] font-semibold">Cómo llegar</span>
              <span className="block text-[12.5px] text-[#111111]/55">A 5 min a pie del metro Colón</span>
            </span>
          </div>
          <MiniMap className="mt-[14px] h-[84px] rounded-[12px]" />
        </div>
      </div>

      {/* WhatsApp flotante */}
      <div className="absolute bottom-[20px] right-[20px] flex items-end gap-[10px]">
        <span className="rounded-[16px] rounded-br-[4px] bg-white px-[14px] py-[10px] text-[13px] font-medium shadow-[0_12px_30px_-12px_rgba(17,17,17,.22)]">¿Te ayudamos? Escríbenos 👋</span>
        <span className="grid h-[54px] w-[54px] place-items-center rounded-full bg-[#25D366] text-white shadow-[0_14px_30px_-8px_rgba(37,211,102,.7)]">
          <WhatsAppGlyph className="h-[28px] w-[28px]" />
        </span>
      </div>
    </div>
  );
}

function NoraMobile() {
  return (
    <div className="relative h-full w-full font-[Inter]" style={{ background: NS.cream, color: NS.ink }}>
      <div className="flex items-center justify-between px-[20px] pt-[58px]">
        <NoraLogo size={21} />
        <span className="grid h-[38px] w-[38px] place-items-center rounded-full bg-white ring-1 ring-[#E5E5E5]"><Menu className="h-[18px] w-[18px]" /></span>
      </div>
      <div className="relative mx-[16px] mt-[14px] h-[226px] overflow-hidden rounded-[24px]">
        <Photo id={7440133} w={600} pos="50% 30%" className="absolute inset-0 h-full w-full" />
        <div className="absolute inset-0 bg-gradient-to-t from-[rgba(17,17,17,.78)] via-[rgba(17,17,17,.1)] to-transparent" />
        <p className="font-display absolute bottom-[16px] left-[16px] right-[16px] text-[25px] font-bold leading-[1.1] text-white">
          Reserva tu cita
          <br />
          en 1 minuto
        </p>
      </div>
      <div className="mx-[16px] mt-[14px] rounded-[22px] bg-white p-[14px] shadow-[0_18px_40px_-22px_rgba(17,17,17,.22)]">
        <p className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#111111]/45">Elige servicio</p>
        {[
          { n: "Corte + peinado", t: "45 min", p: "32 €" },
          { n: "Color + tratamiento", t: "90 min", p: "58 €" },
          { n: "Manicura semipermanente", t: "40 min", p: "22 €" },
        ].map((s, i) => (
          <div key={s.n} className={`mt-[8px] flex items-center justify-between rounded-[14px] px-[12px] py-[9px] ${i === 0 ? "text-white" : ""}`} style={{ background: i === 0 ? NS.ink : NS.soft }}>
            <span>
              <span className="block text-[14px] font-semibold">{s.n}</span>
              <span className="block text-[11.5px] opacity-60">{s.t}</span>
            </span>
            <span className="text-[15px] font-semibold">{s.p}</span>
          </div>
        ))}
        <div className="mt-[10px] flex gap-[6px]">
          {["16:00", "17:30", "18:15", "19:00"].map((t, i) => (
            <span key={t} className={`flex-1 rounded-full py-[7px] text-center text-[12.5px] font-semibold ${i === 1 ? "bg-[#111111] text-white" : "border border-[#E5E5E5]"}`}>{t}</span>
          ))}
        </div>
        <span className="mt-[10px] flex h-[46px] items-center justify-center rounded-[14px] text-[14.5px] font-semibold text-white" style={{ background: NS.ink }}>
          Confirmar cita
        </span>
      </div>
      <div className="mx-[16px] mt-[12px] flex items-start gap-[10px]">
        <span className="grid h-[34px] w-[34px] shrink-0 place-items-center rounded-full bg-[#25D366] text-white"><WhatsAppGlyph className="h-[18px] w-[18px]" /></span>
        <div className="rounded-[16px] rounded-tl-[4px] bg-[#DCF8C6] px-[12px] py-[9px] text-[12.5px] leading-snug">
          ¡Hola Laura! Tu cita del jueves a las 17:30 está confirmada ✨
          <span className="ml-[6px] text-[10px] text-[#111111]/45">17:02 ✓✓</span>
        </div>
      </div>
      <div className="mx-[16px] mt-[12px] flex items-center gap-[10px] rounded-[18px] bg-white p-[10px] ring-1 ring-[#E5E5E5]">
        <MiniMap className="h-[56px] w-[84px] shrink-0 rounded-[12px]" />
        <span>
          <span className="block text-[13.5px] font-semibold">C/ Colón, 24 · Valencia</span>
          <span className="block text-[11.5px] text-[#111111]/55">Cómo llegar · Llamar · Horario</span>
        </span>
      </div>
    </div>
  );
}

export function NoraStudioShowcase() {
  return (
    <DeviceStage label="Maqueta ilustrativa: web de un salón de belleza con reservas, formulario, WhatsApp y ubicación, en ordenador y móvil">
      <div className="relative aspect-[100/76] [transform-style:preserve-3d]">
        <div className="pointer-events-none absolute left-[12%] top-[10%] h-[68%] w-[74%] rounded-full bg-[#E8E8ED] blur-[60px]" style={{ transform: "translateZ(-180px)" }} />
        <div className="pointer-events-none absolute bottom-[6%] left-[10%] h-[7%] w-[64%] rounded-[50%] bg-[#111111]/25 blur-[18px]" style={{ transform: "translateZ(-180px)" }} />

        <DesktopDevice url="norastudio.es" className="absolute left-[1%] top-[6%] w-[82%]" style={{ transform: "rotateY(8deg)" }}>
          <NoraDesktop />
        </DesktopDevice>

        <div className="absolute right-[0.5%] top-[25%] w-[25%]" style={{ transform: "rotateY(-12deg) translateZ(60px)" }}>
          <Rise delay={0.18} y={36}>
            <PhoneDevice>
              <NoraMobile />
            </PhoneDevice>
          </Rise>
        </div>

        <FloatTag
          className="right-[0%] top-[0%] hidden sm:block"
          style={{ transform: "translateZ(90px)" }}
          icon={<WhatsAppGlyph className="h-[18px] w-[18px]" />}
          iconClass="bg-[#25D366]"
          title="Nuevo mensaje de WhatsApp"
          text="“¿Tenéis hueco el jueves?”"
        />
        <FloatTag
          slow
          className="bottom-[2%] left-[-1%] hidden sm:block"
          style={{ transform: "translateZ(80px)" }}
          icon={<MapPin className="h-4 w-4" />}
          iconClass="bg-[#111111]"
          title="Cómo llegar"
          text="C/ Colón, 24 · Valencia"
        />
      </div>
    </DeviceStage>
  );
}
