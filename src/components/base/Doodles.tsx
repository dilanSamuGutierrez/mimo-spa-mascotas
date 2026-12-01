// Formas propias dibujadas en SVG: manchas, trazos, cintas onduladas y destellos.

export function Mancha({ color, className, variante = 1 }: { color: string; className?: string; variante?: 1 | 2 | 3 }) {
  const formas = {
    1: "M421 95c58 54 83 148 51 226s-121 139-212 137S80 400 47 318 31 128 96 74 363 41 421 95Z",
    2: "M398 60c63 37 98 122 79 205s-87 165-177 182S115 414 72 337 18 152 76 88 335 23 398 60Z",
    3: "M440 150c34 82 6 190-71 238s-196 33-266-24S12 207 52 132 178 8 268 12s138 56 172 138Z",
  } as const;
  return (
    <svg viewBox="0 0 500 500" aria-hidden className={className}>
      <path d={formas[variante]} fill={color} />
    </svg>
  );
}

// Tres trazos curvos, como hechos a mano, que se dibujan al cargar
export function Trazos({ color = "var(--color-cielo)", className }: { color?: string; className?: string }) {
  return (
    <svg viewBox="0 0 160 120" fill="none" aria-hidden className={className}>
      <g stroke={color} strokeWidth="9" strokeLinecap="round">
        <path className="trazo" d="M12 62C40 26 78 12 124 16" />
        <path className="trazo" d="M24 86C52 54 88 42 134 44" />
        <path className="trazo" d="M38 108C64 82 96 72 142 74" />
      </g>
    </svg>
  );
}

// Destello de puntos (acompaña títulos)
export function Destello({ color = "var(--color-miel)", className }: { color?: string; className?: string }) {
  return (
    <svg viewBox="0 0 60 80" aria-hidden className={className}>
      <g fill={color}>
        <ellipse cx="18" cy="14" rx="8" ry="11" transform="rotate(-20 18 14)" />
        <ellipse cx="42" cy="36" rx="9" ry="12" transform="rotate(25 42 36)" />
        <ellipse cx="20" cy="58" rx="8" ry="11" transform="rotate(-10 20 58)" />
        <ellipse cx="44" cy="72" rx="5" ry="6" />
      </g>
    </svg>
  );
}

// Rayas de energía en diagonal
export function Rayas({ color = "var(--color-miel)", className }: { color?: string; className?: string }) {
  return (
    <svg viewBox="0 0 120 80" fill="none" aria-hidden className={className}>
      <g stroke={color} strokeWidth="7" strokeLinecap="round">
        <path d="M10 70 58 14" />
        <path d="M34 74 82 18" />
        <path d="M58 76 106 22" />
      </g>
    </svg>
  );
}

// Cinta ondulada que cruza la tarjeta por detrás de la mascota
export function Cinta({ color, className }: { color: string; className?: string }) {
  return (
    <svg viewBox="0 0 640 260" fill="none" preserveAspectRatio="none" aria-hidden className={className}>
      <path
        d="M-40 190C40 110 120 70 210 110s150 130 250 110 140-120 220-150"
        stroke={color}
        strokeWidth="54"
        strokeLinecap="round"
      />
    </svg>
  );
}

// Logotipo tipográfico: "mimo" con punto mandarina
export function Logo({ className }: { className?: string }) {
  return (
    <span className={`inline-flex items-baseline font-titulo text-[30px] font-extrabold leading-none tracking-[-.04em] ${className ?? ""}`}>
      mimo<span className="text-acento">.</span>
    </span>
  );
}
