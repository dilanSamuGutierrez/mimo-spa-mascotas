"use client";
import { useRef, useState } from "react";
import { Check, Dog, Cat } from "lucide-react";
import { Lineas } from "@/components/base/Movimiento";
import { Rayas } from "@/components/base/Doodles";
import { planes, enlaceWhatsApp } from "@/datos/negocio";

type Especie = "perro" | "gato";
const opciones: { valor: Especie; texto: string; icono: typeof Dog }[] = [
  { valor: "perro", texto: "Perros", icono: Dog },
  { valor: "gato", texto: "Gatos", icono: Cat },
];

export default function Precios() {
  const [especie, setEspecie] = useState<Especie>("perro");
  const botones = useRef<(HTMLButtonElement | null)[]>([]);

  const teclado = (e: React.KeyboardEvent, i: number) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const sig = (i + (e.key === "ArrowRight" ? 1 : -1) + opciones.length) % opciones.length;
    setEspecie(opciones[sig].valor);
    botones.current[sig]?.focus();
  };

  return (
    <section id="precios" className="relative bg-papel px-5 py-[clamp(80px,10vw,140px)] md:px-8">
      <Rayas color="var(--color-cielo)" className="absolute left-[7%] top-[13%] hidden w-24 -scale-x-100 lg:block" />
      <Rayas color="var(--color-acento)" className="absolute right-[7%] top-[20%] hidden w-24 lg:block" />
      <div className="mx-auto max-w-[1320px]">
        <div className="text-center">
          <Lineas className="mx-auto max-w-[18ch] font-titulo text-[clamp(38px,4.8vw,64px)] font-extrabold leading-[1.04] tracking-[-.02em]">
            Un precio claro según su tamaño
          </Lineas>

          <div role="tablist" aria-label="Especie" className="mx-auto mt-9 inline-flex rounded-full bg-tarjeta p-1.5">
            {opciones.map(({ valor, texto, icono: Icono }, i) => {
              const activo = especie === valor;
              return (
                <button
                  key={valor}
                  ref={(el) => {
                    botones.current[i] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`pestana-${valor}`}
                  aria-selected={activo}
                  aria-controls="panel-planes"
                  tabIndex={activo ? 0 : -1}
                  onClick={() => setEspecie(valor)}
                  onKeyDown={(e) => teclado(e, i)}
                  className={`inline-flex items-center gap-2 rounded-full px-6 py-3 text-[15px] font-semibold transition-colors duration-300 ${
                    activo ? "bg-tinta text-white" : "text-tinta hover:bg-white"
                  }`}
                >
                  <Icono size={18} /> {texto}
                </button>
              );
            })}
          </div>
        </div>

        <div
          id="panel-planes"
          role="tabpanel"
          aria-labelledby={`pestana-${especie}`}
          aria-live="polite"
          className="mt-12 grid gap-5 md:grid-cols-3"
        >
          {planes[especie].map((p) => (
            <article
              key={`${especie}-${p.nombre}`}
              className={`flex animate-[subir_.45s_ease-out] flex-col rounded-[28px] p-[clamp(24px,2.6vw,36px)] ${
                p.destacado ? "bg-tinta text-white" : "bg-tarjeta"
              }`}
            >
              <span className="w-max rounded-full px-4 py-1.5 text-[15px] font-bold text-tinta" style={{ background: p.color }}>
                {p.precio} COP
              </span>
              <h3 className="mt-6 font-titulo text-[32px] font-extrabold leading-none">{p.nombre}</h3>
              <p className={`mt-2 ${p.destacado ? "text-white/70" : "text-suave"}`}>{p.para}</p>
              <ul className={`mt-6 grid gap-3 border-t pt-6 ${p.destacado ? "border-white/15" : "border-linea"}`}>
                {p.incluye.map((x) => (
                  <li key={x} className="flex items-center gap-2.5">
                    <Check size={18} className={p.destacado ? "text-miel" : "text-acento"} />
                    {x}
                  </li>
                ))}
              </ul>
              <a
                href={enlaceWhatsApp(`Hola mimo., quiero reservar el plan ${p.nombre} (${especie}) de ${p.precio}.`)}
                target="_blank"
                rel="noopener noreferrer"
                className={`mt-8 rounded-full py-3.5 text-center font-semibold transition-colors ${
                  p.destacado ? "bg-acento text-white hover:bg-acento-oscuro" : "bg-white hover:bg-fondo"
                }`}
              >
                Reservar este plan
              </a>
            </article>
          ))}
        </div>

        <p className="mt-8 flex flex-wrap justify-between gap-3 text-sm text-suave">
          <span>Precios de ejemplo en pesos colombianos, IVA incluido. Mascotas con nudos severos pueden tener un recargo que te avisamos antes.</span>
          <a href="#preguntas" className="font-semibold text-tinta underline underline-offset-4">
            ¿Dudas? Mira las preguntas
          </a>
        </p>
      </div>
    </section>
  );
}
