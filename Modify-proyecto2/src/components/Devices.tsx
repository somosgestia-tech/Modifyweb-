import { useLayoutEffect, useRef, useState, type CSSProperties, type PointerEvent, type ReactNode } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { ChevronLeft, ChevronRight, Lock, RotateCw } from "lucide-react";

/* ---------- Fotografía profesional (Pexels) con carga diferida y fallback ---------- */
import gymImg from "../assets/photos/gym.jpg";
import casaHeroImg from "../assets/photos/casa_hero.jpg";
import casaMobileImg from "../assets/photos/casa_mobile.jpg";
import dish1Img from "../assets/photos/dish1.jpg";
import dish2Img from "../assets/photos/dish2.jpg";
import dish3Img from "../assets/photos/dish3.jpg";
import noraDesktopImg from "../assets/photos/nora_desktop.jpg";
import noraMobileImg from "../assets/photos/nora_mobile.jpg";

/* Copias incrustadas: si la foto remota no carga (bloqueo, sin conexión, vista previa), se ve igualmente la foto */
const LOCAL_PHOTOS: Record<number, string> = {
  4754004: gymImg,
  12419160: casaHeroImg,
  36237503: casaMobileImg,
  28503612: dish1Img,
  33136838: dish2Img,
  30882828: dish3Img,
  5368632: noraDesktopImg,
  7440133: noraMobileImg,
};

const pexels = (id: number, w: number) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;

export function Photo({
  id,
  w = 1200,
  pos = "center",
  className = "",
  alt = "",
  fallback,
}: {
  id: number;
  w?: number;
  pos?: string;
  className?: string;
  alt?: string;
  fallback?: string;
}) {
  const [failed, setFailed] = useState(false);
  // Si el llamador ya posiciona la foto (absolute), no forzamos "relative"
  const positioned = /(^|\s)absolute(\s|$)/.test(className) ? "" : "relative ";
  return (
    <span className={`${positioned}block overflow-hidden ${fallback ?? "bg-[linear-gradient(135deg,#E9DECF,#CDB08F_55%,#94704F)]"} ${className}`}>
      {(!failed || LOCAL_PHOTOS[id]) && (
        <img
          src={failed ? LOCAL_PHOTOS[id] : pexels(id, w)}
          alt={alt}
          loading="lazy"
          decoding="async"
          draggable={false}
          onError={() => { if (!failed) setFailed(true); }}
          className="absolute inset-0 h-full w-full object-cover"
          style={{ objectPosition: pos }}
        />
      )}
    </span>
  );
}

/* ---------- Pantalla escalada: diseña a tamaño real y se adapta al contenedor ---------- */
export function ScaledScreen({ width, height, children }: { width: number; height: number; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => setScale(el.clientWidth / width);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [width]);

  return (
    <div ref={ref} className="relative w-full overflow-hidden" style={{ aspectRatio: `${width} / ${height}` }}>
      <div
        aria-hidden
        className="pointer-events-none absolute left-0 top-0 origin-top-left select-none"
        style={{ width, height, transform: `scale(${scale})`, visibility: scale ? "visible" : "hidden" }}
      >
        {children}
      </div>
    </div>
  );
}

function BrowserChrome({ url }: { url: string }) {
  return (
    <div className="flex h-[40px] items-center gap-5 border-b border-black/[.06] bg-[#F2F3F6] px-[18px]">
      <div className="flex gap-[8px]">
        <i className="block h-[12px] w-[12px] rounded-full bg-[#FF5F57]" />
        <i className="block h-[12px] w-[12px] rounded-full bg-[#FEBC2E]" />
        <i className="block h-[12px] w-[12px] rounded-full bg-[#28C840]" />
      </div>
      <div className="flex items-center gap-[10px] text-[#A1A1A6]">
        <ChevronLeft className="h-[17px] w-[17px]" />
        <ChevronRight className="h-[17px] w-[17px]" />
        <RotateCw className="h-[14px] w-[14px]" />
      </div>
      <div className="mx-auto flex h-[26px] w-[480px] items-center justify-center gap-[7px] rounded-[8px] bg-white text-[13px] font-medium text-[#3D4B63] ring-1 ring-black/[.06]">
        <Lock className="h-[11px] w-[11px] text-[#14854A]" strokeWidth={2.6} /> {url}
      </div>
      <div className="w-[96px]" />
    </div>
  );
}

/* ---------- Monitor de sobremesa ---------- */
export function DesktopDevice({
  url,
  children,
  className = "",
  style,
}: {
  url: string;
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <div className={className} style={style}>
      <div className="relative rounded-[14px] bg-[linear-gradient(180deg,#2C3447,#0B0F18)] p-[1.25%] shadow-[0_50px_90px_-40px_rgba(17,17,17,.32),0_22px_44px_-22px_rgba(17,17,17,.24)] ring-1 ring-black/50">
        <i className="absolute left-1/2 top-[0.45%] block h-[4px] w-[4px] -translate-x-1/2 rounded-full bg-white/15" />
        <div className="relative overflow-hidden rounded-[8px] bg-white">
          <ScaledScreen width={1280} height={800}>
            <BrowserChrome url={url} />
            <div className="relative h-[760px] w-[1280px] overflow-hidden">{children}</div>
          </ScaledScreen>
          <span className="pointer-events-none absolute inset-0 bg-[linear-gradient(116deg,rgba(255,255,255,.16)_0%,rgba(255,255,255,0)_36%)]" />
        </div>
      </div>
      {/* peana */}
      <div className="relative mx-auto aspect-[9/4] w-[17%]">
        <span className="absolute inset-0 bg-[linear-gradient(180deg,#8E97A7_0%,#D3D8DF_38%,#BCC2CC_100%)] [clip-path:polygon(17%_0,83%_0,100%_100%,0_100%)]" />
      </div>
      <div className="relative mx-auto aspect-[22/1] w-[34%] rounded-b-[6px] rounded-t-[2px] bg-[linear-gradient(180deg,#EEF0F3,#A7AEBA)] shadow-[0_14px_20px_-8px_rgba(17,17,17,.24)]" />
    </div>
  );
}

/* ---------- Smartphone ---------- */
function StatusBar({ light }: { light: boolean }) {
  return (
    <div
      className={`absolute inset-x-0 top-0 z-50 flex h-[50px] items-center justify-between px-[32px] pt-[4px] text-[15px] font-semibold ${
        light ? "text-white" : "text-[#111111]"
      }`}
    >
      <span>9:41</span>
      <span className="absolute left-1/2 top-[11px] h-[32px] w-[116px] -translate-x-1/2 rounded-full bg-black" />
      <span className="flex items-center gap-[6px]">
        <span className="flex items-end gap-[2px]">
          {[5, 8, 11, 14].map((h) => (
            <i key={h} className="block w-[3px] rounded-[1px] bg-current" style={{ height: h }} />
          ))}
        </span>
        <svg viewBox="0 0 16 12" className="h-[12px] w-[16px]" fill="currentColor">
          <path d="M8 11.6 5.6 9.1a3.4 3.4 0 0 1 4.8 0L8 11.6Zm-4.3-4.4 1.2 1.2a4.4 4.4 0 0 1 6.2 0l1.2-1.2a6.1 6.1 0 0 0-8.6 0ZM1.2 4.7l1.2 1.2a7.9 7.9 0 0 1 11.2 0l1.2-1.2a9.6 9.6 0 0 0-13.6 0Z" />
        </svg>
        <span className="relative block h-[12px] w-[25px] rounded-[4px] p-[1.5px]" style={{ border: "1.5px solid currentColor", opacity: 0.9 }}>
          <i className="block h-full w-[76%] rounded-[2px] bg-current" />
        </span>
      </span>
    </div>
  );
}

export function PhoneDevice({
  children,
  className = "",
  style,
  statusLight = false,
}: {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  statusLight?: boolean;
}) {
  return (
    <div className={className} style={style}>
      <div className="relative">
        <i className="absolute left-[-1.4%] top-[17%] block h-[5.5%] w-[1.8%] rounded-l-[3px] bg-[#1C2333]" />
        <i className="absolute left-[-1.4%] top-[25%] block h-[9.5%] w-[1.8%] rounded-l-[3px] bg-[#1C2333]" />
        <i className="absolute right-[-1.4%] top-[22%] block h-[13%] w-[1.8%] rounded-r-[3px] bg-[#1C2333]" />
        <div
          className="relative bg-[linear-gradient(160deg,#3A4358,#141A27_45%,#0A0E16)] p-[3.4%] shadow-[0_46px_80px_-30px_rgba(17,17,17,.34),0_18px_36px_-18px_rgba(17,17,17,.24)] ring-1 ring-black/60"
          style={{ borderRadius: "15.5% / 7.2%" }}
        >
          <div className="relative overflow-hidden bg-white" style={{ borderRadius: "12.5% / 5.8%" }}>
            <ScaledScreen width={390} height={844}>
              <div className="relative h-[844px] w-[390px] overflow-hidden">
                {children}
                <StatusBar light={statusLight} />
                <i className="absolute bottom-[8px] left-1/2 z-50 block h-[5px] w-[134px] -translate-x-1/2 rounded-full bg-[#111111]/70" />
              </div>
            </ScaledScreen>
            <span className="pointer-events-none absolute inset-0 bg-[linear-gradient(125deg,rgba(255,255,255,.2)_0%,rgba(255,255,255,0)_30%)]" />
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- Escenario 3D con parallax sutil al mover el ratón ---------- */
export function DeviceStage({ children, label, className = "" }: { children: ReactNode; label: string; className?: string }) {
  const reduce = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-4.5, 4.5]), { stiffness: 110, damping: 20, mass: 0.6 });
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [3.5, -3.5]), { stiffness: 110, damping: 20, mass: 0.6 });

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (reduce || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const reset = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <div role="img" aria-label={label} onPointerMove={onMove} onPointerLeave={reset} className={`relative ${className}`} style={{ perspective: 1500 }}>
      <motion.div className="relative" style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}>
        {children}
      </motion.div>
    </div>
  );
}

/* Entrada escalonada para piezas dentro del escenario */
export function Rise({ children, delay = 0, y = 26 }: { children: ReactNode; delay?: number; y?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

/* ---------- Etiqueta flotante ---------- */
export function FloatTag({
  icon,
  iconClass,
  title,
  text,
  className = "",
  style,
  slow = false,
}: {
  icon: ReactNode;
  iconClass: string;
  title: string;
  text: string;
  className?: string;
  style?: CSSProperties;
  slow?: boolean;
}) {
  return (
    <div className={`absolute ${className}`} style={style}>
      <div
        className={`${slow ? "animate-floaty-delay" : "animate-floaty"} flex items-center gap-2.5 rounded-2xl border border-[#E5E5E5] bg-white py-2.5 pl-2.5 pr-4 shadow-[0_20px_44px_-16px_rgba(17,17,17,.24)]`}
      >
        <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl text-white ${iconClass}`}>{icon}</span>
        <span className="leading-tight">
          <span className="block whitespace-nowrap text-[12.5px] font-bold text-[#111111]">{title}</span>
          <span className="block whitespace-nowrap text-[11.5px] text-[#777777]">{text}</span>
        </span>
      </div>
    </div>
  );
}

/* ---------- Mapa ilustrado ---------- */
export function MiniMap({ className = "", dark = false }: { className?: string; dark?: boolean }) {
  return (
    <span className={`relative block overflow-hidden ${className}`}>
      <svg viewBox="0 0 300 140" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full">
        <rect width="300" height="140" fill={dark ? "#183049" : "#EFEAE1"} />
        <path d="M0 104C55 94 105 116 165 102S258 90 300 98V140H0Z" fill={dark ? "#1F4A78" : "#BBDDF3"} />
        <rect x="186" y="14" width="62" height="38" rx="7" fill={dark ? "#21443A" : "#CFE6C4"} />
        <rect x="20" y="58" width="36" height="22" rx="4" fill={dark ? "#20384F" : "#E4DED3"} />
        <rect x="96" y="12" width="40" height="22" rx="4" fill={dark ? "#20384F" : "#E4DED3"} />
        <path d="M0 46H300M0 82H300M76 0V140M160 0V104M236 0V100" stroke={dark ? "#2B4A6B" : "#FFFFFF"} strokeWidth="8" />
        <path d="M0 46H300M76 0V140" stroke={dark ? "#3E6590" : "#F6D69B"} strokeWidth="3.5" />
        <path d="M118 82 L160 46" stroke={dark ? "#2B4A6B" : "#FFFFFF"} strokeWidth="6" />
      </svg>
      <span className="absolute left-[50%] top-[44%] -translate-x-1/2 -translate-y-full">
        <svg viewBox="0 0 24 32" className="h-[28px] w-[21px] drop-shadow-[0_4px_6px_rgba(0,0,0,.3)]">
          <path d="M12 0C5.4 0 0 5.2 0 11.7 0 20.4 12 32 12 32s12-11.6 12-20.3C24 5.2 18.6 0 12 0Z" fill="#E5484D" />
          <circle cx="12" cy="11.5" r="4.6" fill="#fff" />
        </svg>
      </span>
    </span>
  );
}

/* ---------- Icono WhatsApp ---------- */
export function WhatsAppGlyph({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5.1-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.6-6.1c-.3-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4 0-.5.1-.7l.4-.5c.1-.2.1-.3 0-.5L9.4 8c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.2-.7.6-.2.5-.9 2.1-.9 4.3a7.4 7.4 0 0 0 1.6 3.9 8.3 8.3 0 0 0 5.6 2.7c.8.1 1.4-.1 1.9-.3.5-.2 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2 0-.1-.2-.1-.5-.2z" />
    </svg>
  );
}
