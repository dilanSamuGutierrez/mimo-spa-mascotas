"use client";
import { useState } from "react";
import { Plus } from "lucide-react";
import { Lineas, Subir } from "@/components/base/Movimiento";
import { Boton } from "@/components/base/Piezas";
import { preguntas, enlaceWhatsApp } from "@/datos/negocio";

export default function Preguntas() {
  const [abierta, setAbierta] = useState<number | null>(0);
  return (
    <section id="preguntas" className="px-5 py-[clamp(80px,10vw,140px)] md:px-8">
      <div className="mx-auto grid max-w-[1320px] gap-12 md:grid-cols-[.8fr_1.2fr] md:gap-20">
        <div className="md:sticky md:top-28 md:self-start">
          <Lineas className="font-titulo text-[clamp(36px,4.4vw,58px)] font-extrabold leading-[1.05] tracking-[-.02em]">
            Lo que nos preguntan antes de la primera cita
          </Lineas>
          <Subir className="mt-8 rounded-[24px] bg-tarjeta p-6">
            <p className="font-semibold">¿No encuentras tu pregunta?</p>
            <p className="mt-1 text-suave">Escríbenos y te respondemos en horario de atención.</p>
            <Boton href={enlaceWhatsApp("Hola mimo., tengo una pregunta.")} externo variante="tinta" className="mt-5">
              Preguntar por WhatsApp
            </Boton>
          </Subir>
        </div>

        <Subir grupo className="divide-y divide-linea border-y border-linea">
          {preguntas.map((q, i) => {
            const activa = abierta === i;
            return (
              <div key={q.p}>
                <h3>
                  <button
                    type="button"
                    id={`pregunta-${i}`}
                    aria-expanded={activa}
                    aria-controls={`respuesta-${i}`}
                    onClick={() => setAbierta(activa ? null : i)}
                    className="flex w-full items-center justify-between gap-6 py-6 text-left text-[clamp(18px,1.6vw,22px)] font-bold"
                  >
                    {q.p}
                    <span
                      className={`grid size-10 shrink-0 place-items-center rounded-full transition-[transform,background-color] duration-300 ${
                        activa ? "rotate-45 bg-acento text-white" : "bg-tarjeta"
                      }`}
                    >
                      <Plus size={18} />
                    </span>
                  </button>
                </h3>
                <div
                  id={`respuesta-${i}`}
                  role="region"
                  aria-labelledby={`pregunta-${i}`}
                  className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(.65,0,.35,1)] ${activa ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                >
                  <div className="overflow-hidden" inert={!activa}>
                    <p className="max-w-[60ch] pb-6 text-[17px] leading-relaxed text-suave">{q.r}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </Subir>
      </div>
    </section>
  );
}
