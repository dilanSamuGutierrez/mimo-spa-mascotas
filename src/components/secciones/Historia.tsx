import Image from "next/image";
import { HeartHandshake, Leaf, Camera } from "lucide-react";
import { Lineas, Parallax, Subir } from "@/components/base/Movimiento";
import { Boton } from "@/components/base/Piezas";
import { Mancha, Rayas } from "@/components/base/Doodles";
import { imagenes } from "@/datos/imagenes";
import { enlaceMapa } from "@/datos/negocio";

const puntos = [
  { icono: HeartHandshake, titulo: "Sin jaulas ni turnos cruzados", texto: "Atendemos una mascota a la vez, así no hay ladridos ajenos ni esperas encerradas." },
  { icono: Leaf, titulo: "Productos hipoalergénicos", texto: "Champús de pH adaptado y sin perfumes fuertes. Si tiene fórmula del veterinario, la usamos." },
  { icono: Camera, titulo: "Te avisamos con foto", texto: "Recibes una foto por WhatsApp al terminar y recomendaciones para mantenerlo en casa." },
];

export default function Historia() {
  return (
    <section className="overflow-x-clip bg-[#fff2e0] px-5 py-[clamp(80px,10vw,140px)] md:px-8">
      <div className="mx-auto grid max-w-[1320px] items-center gap-14 md:grid-cols-[1fr_1fr] md:gap-20">
        <div>
          <Lineas className="font-titulo text-[clamp(36px,4.4vw,58px)] font-extrabold leading-[1.05] tracking-[-.02em]">
            Un spa pequeño en Cedritos, pensado para que no haya estrés
          </Lineas>
          <Subir grupo className="mt-10 grid gap-7">
            {puntos.map(({ icono: Icono, titulo, texto }) => (
              <div key={titulo} className="grid grid-cols-[auto_1fr] gap-4">
                <span className="grid size-12 place-items-center rounded-2xl bg-white text-acento">
                  <Icono size={22} />
                </span>
                <div>
                  <h3 className="text-lg font-bold">{titulo}</h3>
                  <p className="mt-1 max-w-[44ch] text-suave">{texto}</p>
                </div>
              </div>
            ))}
          </Subir>
          <Subir className="mt-10">
            <Boton href={enlaceMapa} externo variante="tinta">
              Ver cómo llegar
            </Boton>
          </Subir>
        </div>

        <Subir className="relative">
          <Rayas className="absolute -left-8 -top-10 w-24 md:-left-12" />
          <Parallax fuerza={0.08} className="aspect-[4/5] rounded-[32px]">
            <div className="absolute inset-x-0 -top-[10%] h-[120%]">
              <Image src={imagenes.historia.src} alt={imagenes.historia.alt} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
            </div>
          </Parallax>
          <Mancha color="var(--color-miel)" variante={1} className="pointer-events-none absolute -bottom-12 -right-5 w-[38%] md:-right-10" />
        </Subir>
      </div>
    </section>
  );
}
