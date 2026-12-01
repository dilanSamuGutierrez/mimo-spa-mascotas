import { Lineas, Subir } from "@/components/base/Movimiento";
import { pasos } from "@/datos/negocio";

const colores = ["bg-menta", "bg-miel", "bg-[#ffb8a6]", "bg-cielo"];

// Reemplaza los testimonios de la referencia: no hay reseñas reales en un negocio conceptual
export default function Visita() {
  return (
    <section className="px-5 py-[clamp(80px,10vw,140px)] md:px-8">
      <div className="mx-auto max-w-[1320px]">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Lineas className="max-w-[16ch] font-titulo text-[clamp(36px,4.4vw,58px)] font-extrabold leading-[1.05] tracking-[-.02em]">
              De la reserva a la foto final
            </Lineas>
          </div>
          <Subir>
            <p className="max-w-[38ch] text-lg text-suave">Cuatro pasos, sin letra pequeña. Puedes quedarte en la sala de espera o volver cuando te avisemos.</p>
          </Subir>
        </div>

        <Subir as="ol" grupo className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {pasos.map((p, i) => (
            <li key={p.titulo} className="group relative flex min-h-[230px] gap-10 sm:min-h-[300px] flex-col justify-between overflow-hidden rounded-[28px] bg-papel p-7">
              <span
                aria-hidden
                className={`absolute -right-8 -top-8 size-32 rounded-full ${colores[i]} transition-transform duration-700 ease-[cubic-bezier(.65,0,.35,1)] group-hover:scale-[1.35]`}
              />
              <span className="relative font-titulo text-[72px] font-extrabold leading-none">0{i + 1}</span>
              <div className="relative">
                <h3 className="font-titulo text-2xl font-extrabold leading-tight">{p.titulo}</h3>
                <p className="mt-2 text-suave">{p.texto}</p>
              </div>
            </li>
          ))}
        </Subir>
      </div>
    </section>
  );
}
