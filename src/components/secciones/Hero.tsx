"use client";
import Image from "next/image";
import { useRef } from "react";
import { Clock, Leaf, Camera } from "lucide-react";
import { gsap, useGSAP, reducido } from "@/lib/gsap";
import { Lineas, Subir } from "@/components/base/Movimiento";
import { Boton } from "@/components/base/Piezas";
import { Mancha, Trazos } from "@/components/base/Doodles";
import { imagenes } from "@/datos/imagenes";
import { enlaceWhatsApp } from "@/datos/negocio";

const sellos = [
  { icono: Clock, texto: "Una mascota a la vez" },
  { icono: Leaf, texto: "Productos hipoalergénicos" },
  { icono: Camera, texto: "Foto al terminar" },
];

export default function Hero() {
  const escena = useRef<HTMLDivElement>(null);

  // Propuesta propia: las manchas crecen y la mascota sube al cargar; en scroll, ligera profundidad
  useGSAP(
    () => {
      if (reducido()) return;
      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
      tl.fromTo(".mancha", { scale: 0.6, opacity: 0 }, { scale: 1, opacity: 1, duration: 1.2, stagger: 0.12 }, 0.1)
        .fromTo(".mascota", { yPercent: 18, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 1.3 }, 0.25);
      gsap.to(".mascota", {
        yPercent: -6,
        ease: "none",
        scrollTrigger: { trigger: escena.current, start: "top top", end: "bottom top", scrub: true },
      });
      gsap.to(".mancha-a", {
        yPercent: 10,
        rotate: 8,
        ease: "none",
        scrollTrigger: { trigger: escena.current, start: "top top", end: "bottom top", scrub: true },
      });
    },
    { scope: escena },
  );

  return (
    <section id="inicio" className="relative overflow-hidden bg-[#fff2e0] pt-[76px]">
      <div className="mx-auto grid max-w-[1320px] items-center gap-6 px-5 md:grid-cols-[1.05fr_1fr] md:gap-4 md:px-8">
        <div className="pt-10 md:py-20">
          <Lineas
            as="h1"
            alCargar
            className="font-titulo text-[clamp(46px,6.2vw,88px)] font-extrabold leading-[1.02] tracking-[-.025em]"
          >
            Baño, corte y mimos para tu peludo
          </Lineas>
          <Subir alCargar retraso={0.35}>
            <p className="mt-6 max-w-[34ch] text-[clamp(17px,1.5vw,20px)] font-medium leading-relaxed text-tinta/80">
              Perros y gatos salen limpios, tranquilos y oliendo a poco. Sin jaulas, sin afanes y con cita previa.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
              <Boton href={enlaceWhatsApp()} externo>
                Reservar por WhatsApp
              </Boton>
              <a href="#servicios" className="font-semibold underline decoration-acento decoration-2 underline-offset-[6px]">
                Ver servicios y precios
              </a>
            </div>
          </Subir>
          <Subir grupo alCargar className="mt-10 hidden flex-wrap gap-x-6 gap-y-3 text-sm font-medium text-suave sm:flex">
            {sellos.map(({ icono: Icono, texto }) => (
              <span key={texto} className="inline-flex items-center gap-2">
                <Icono size={17} className="text-acento" />
                {texto}
              </span>
            ))}
          </Subir>
        </div>

        <div ref={escena} className="relative mx-auto aspect-square w-full max-w-[640px] self-end">
          <Mancha color="var(--color-acento)" variante={3} className="mancha mancha-a absolute right-[2%] top-[14%] w-[62%]" />
          <Mancha color="var(--color-miel)" variante={2} className="mancha absolute -left-[4%] bottom-[-14%] w-[52%]" />
          <Trazos className="absolute left-[10%] top-[4%] w-[24%] -rotate-6" />
          <div className="mascota absolute inset-0">
            <Image
              src={imagenes.hero.src}
              alt={imagenes.hero.alt}
              fill
              preload
              quality={85}
              sizes="(min-width: 768px) 640px, 100vw"
              className="object-contain object-bottom"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
