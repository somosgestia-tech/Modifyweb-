/*
 * Identidad de Modify — símbolo «M» de dos cintas en degradado + logotipo.
 * Versión oscura para fondos claros y versión clara para fondos oscuros.
 */
import lockupDark from "../assets/brand/modify-lockup-dark.png";
import lockupLight from "../assets/brand/modify-lockup-light.png";
import markDark from "../assets/brand/modify-mark-dark.png";
import markLight from "../assets/brand/modify-mark-light.png";

/* Símbolo «M» aislado */
export function LogoMark({ className = "", light = false, title }: { className?: string; light?: boolean; title?: string }) {
  return (
    <img
      src={light ? markLight : markDark}
      width={520}
      height={223}
      alt={title ?? ""}
      aria-hidden={title ? undefined : true}
      draggable={false}
      className={`select-none ${className}`}
    />
  );
}

/* Logotipo completo (símbolo + «Modify») */
export function LogoLockup({ className = "", light = false, alt = "Modify" }: { className?: string; light?: boolean; alt?: string }) {
  return (
    <img
      src={light ? lockupLight : lockupDark}
      width={1100}
      height={201}
      alt={alt}
      draggable={false}
      className={`select-none ${className}`}
    />
  );
}

/* Versión completa para fondos oscuros (pie de página) */
export function LogoFull({ className = "" }: { className?: string; color?: string }) {
  return <LogoLockup light className={className} />;
}

/* Cabecera: logotipo horizontal (con lema opcional bajo «Modify») */
export default function Logo({ dark = false, compact = false, tagline = false }: { dark?: boolean; compact?: boolean; tagline?: boolean }) {
  return (
    <a href="#inicio" className="group relative inline-flex flex-col" aria-label="Modify — Ir al inicio">
      <LogoLockup
        light={dark}
        alt=""
        className={`h-auto transition-transform duration-500 ease-out group-hover:scale-[1.03] ${
          compact ? "w-[120px]" : "w-[142px] sm:w-[164px] lg:w-[186px]"
        }`}
      />
      {tagline && (
        <span
          aria-hidden
          className="pointer-events-none absolute left-[42.6%] top-[96%] hidden whitespace-nowrap text-[7.5px] font-medium uppercase tracking-[0.34em] text-[#111111]/80 lg:block"
        >
          Soluciones digitales
        </span>
      )}
    </a>
  );
}
