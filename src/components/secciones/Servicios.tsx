import Image from "next/image";
import { Bath, Scissors, PawPrint, Cat, Clock } from "lucide-react";
import { Lineas, Subir } from "@/components/base/Movimiento";
import { Cinta, Destello } from "@/components/base/Doodles";
import { servicios } from "@/datos/negocio";
import { imagenes } from "@/datos/imagenes";

const iconos = { bano: Bath, corte: Scissors, unas: PawPrint, gatos: Cat };

// Cuadrícula 2×2 al estilo Pawcare: texto arriba, mascota recortada abajo sobre una cinta ondulada
export default function Servicios() {
  return (
    <section id="servicios" className="bg-papel px-5 py-[clamp(80px,10vw,140px)] md:px-8">
      <div className="mx-auto max-w-[1320px]">
        <div className="mx-auto max-w-[720px] text-center">
          <div className="relative inline-block">
            <Lineas className="font-titulo text-[clamp(38px,4.8vw,64px)] font-extrabold leading-[1.04] tracking-[-.02em]">
              Todo lo que necesita para salir feliz
            </Lineas>
            <Destello className="absolute -right-10 top-1/2 hidden w-9 md:block" />
          </div>
          <Subir>
            <p className="mx-auto mt-5 max-w-[48ch] text-lg text-suave">
              Valores de ejemplo para un perro pequeño. Te confirmamos el valor exacto por WhatsApp según tamaño y estado del pelo.
            </p>
          </Subir>
        </div>

        <Subir grupo className="mt-14 grid gap-5 md:mt-20 md:grid-cols-2">
          {servicios.map((s) => {
            const Icono = iconos[s.clave];
            const foto = imagenes.servicios[s.clave];
            return (
              <article key={s.clave} className="group relative flex flex-col overflow-hidden rounded-[28px] bg-tarjeta">
                <div className="relative z-10 grid grid-cols-[auto_1fr] gap-x-5 gap-y-2 p-[clamp(24px,3vw,40px)] pb-0">
                  <span className="row-span-2 grid size-[64px] place-items-center rounded-full bg-tinta text-white transition-transform duration-500 group-hover:-rotate-12 md:size-[72px]">
                    <Icono size={28} strokeWidth={2} />
                  </span>
                  <h3 className="font-titulo text-[clamp(26px,2.4vw,32px)] font-extrabold leading-[1.1]">{s.titulo}</h3>
                  <p className="col-start-2 max-w-[42ch] text-[16px] leading-relaxed text-suave max-sm:col-span-2 max-sm:col-start-1">{s.texto}</p>
                  <p className="col-span-2 mt-3 flex flex-wrap items-center gap-2 text-sm font-semibold sm:col-start-2 sm:col-span-1">
                    <span className="rounded-full bg-white px-3 py-1.5">Desde {s.desde}</span>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5">
                      <Clock size={14} /> {s.duracion}
                    </span>
                  </p>
                </div>
                <div className="relative mt-2 aspect-[3/2] w-full">
                  <Cinta
                    color={s.cinta}
                    className="absolute inset-x-0 top-[28%] h-[60%] w-full transition-transform duration-700 ease-[cubic-bezier(.65,0,.35,1)] group-hover:translate-x-[-4%] group-hover:scale-y-110"
                  />
                  <Image
                    src={foto.src}
                    alt={foto.alt}
                    fill
                    sizes="(min-width: 768px) 640px, 100vw"
                    className="object-contain object-bottom transition-transform duration-700 ease-[cubic-bezier(.65,0,.35,1)] group-hover:scale-[1.04]"
                  />
                </div>
              </article>
            );
          })}
        </Subir>
      </div>
    </section>
  );
}
