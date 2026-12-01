import { ArrowUpRight } from "lucide-react";

// Botón píldora. Con "externo" abre en otra pestaña (WhatsApp, mapas)
export function Boton({
  href,
  children,
  variante = "acento",
  externo = false,
  className,
}: {
  href: string;
  children: React.ReactNode;
  variante?: "acento" | "tinta" | "claro";
  externo?: boolean;
  className?: string;
}) {
  const estilos = {
    acento: "bg-acento text-white hover:bg-acento-oscuro",
    tinta: "bg-tinta text-white hover:bg-[#3a2d5c]",
    claro: "bg-white text-tinta hover:bg-fondo",
  }[variante];
  return (
    <a
      href={href}
      {...(externo ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`group inline-flex items-center justify-center gap-2.5 rounded-full py-3.5 pl-6 pr-3.5 text-[15px] font-semibold transition-colors duration-300 ${estilos} ${className ?? ""}`}
    >
      {children}
      <span className="grid size-8 place-items-center rounded-full bg-white/20 transition-transform duration-500 ease-[cubic-bezier(.65,0,.35,1)] group-hover:rotate-45">
        <ArrowUpRight size={16} strokeWidth={2.4} />
      </span>
    </a>
  );
}
