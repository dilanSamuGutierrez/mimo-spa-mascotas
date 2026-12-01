"use client";
import Image from "next/image";
import { useRef } from "react";
import { gsap, useGSAP, reducido } from "@/lib/gsap";
import { Lineas, Subir } from "@/components/base/Movimiento";
import { imagenes } from "@/datos/imagenes";

// Franja de fotos que se desplaza en horizontal con el scroll (como la referencia Pet Grooming)
export default function Equipo() {
  const seccion = useRef<HTMLElement>(null);
  const pista = useRef<HTMLDivElement>(null);
  const fotos = [...imagenes.equipo, ...imagenes.equipo.slice(0, 3)];

  useGSAP(
    () => {
      if (reducido() || !pista.current) return;
      gsap.fromTo(
        pista.current,
        { x: () => -innerWidth * 0.05 },
        {
          x: () => -(pista.current!.scrollWidth - innerWidth * 0.95),
          ease: "none",
          scrollTrigger: { trigger: seccion.current, start: "top bottom", end: "bottom top", scrub: true, invalidateOnRefresh: true },
        },
      );
    },
    { scope: seccion },
  );

  return (
    <section ref={seccion} id="equipo" className="overflow-hidden py-[clamp(80px,10vw,140px)]">
      <div className="mx-auto max-w-[760px] px-5 text-center">
        <Lineas className="font-titulo text-[clamp(36px,4.4vw,60px)] font-extrabold leading-[1.05] tracking-[-.02em]">
          Manos pacientes que conocen a cada peludo
        </Lineas>
        <Subir>
          <p className="mx-auto mt-5 max-w-[46ch] text-lg text-suave">
            Peluqueros formados en manejo amable: leemos el lenguaje de tu mascota y ajustamos el ritmo a ella, no al reloj.
          </p>
        </Subir>
      </div>

      <div className="mt-14 md:mt-20">
        <div ref={pista} className="flex w-max gap-4 pl-5 md:gap-5 md:pl-0">
          {fotos.map((f, i) => (
            <figure
              key={`${f.src}-${i}`}
              className={`relative aspect-[4/5] w-[62vw] shrink-0 overflow-hidden rounded-[22px] sm:w-[300px] ${i % 2 ? "md:translate-y-8" : ""}`}
            >
              <Image src={f.src} alt={i >= imagenes.equipo.length ? "" : f.alt} fill sizes="(min-width: 640px) 300px, 62vw" className="object-cover" />
              <figcaption className="absolute bottom-3 left-3 rounded-full bg-white/90 px-3.5 py-1.5 text-[13px] font-semibold backdrop-blur">
                {f.rol}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
