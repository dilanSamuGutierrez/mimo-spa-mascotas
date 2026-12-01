import Image from "next/image";
import { Lineas, Parallax, Subir } from "@/components/base/Movimiento";
import { Boton } from "@/components/base/Piezas";
import { imagenes } from "@/datos/imagenes";
import { enlaceWhatsApp } from "@/datos/negocio";

// Foto a sangre con el llamado centrado (como "Let's take care of your buddy" de la referencia)
export default function Llamado() {
  return (
    <section className="relative isolate">
      {/* Parallax añade "relative", por eso el posicionamiento absoluto va en un contenedor aparte */}
      <div className="absolute inset-0 -z-10">
        <Parallax fuerza={0.1} className="h-full">
          <div className="absolute inset-x-0 -top-[12%] h-[124%]">
            <Image src={imagenes.cta.src} alt="" fill sizes="100vw" className="object-cover" />
          </div>
        </Parallax>
      </div>
      <div className="absolute inset-0 -z-10 bg-[#1b1430]/45" />
      <div className="flex min-h-[min(88vh,760px)] flex-col items-center justify-center px-5 py-24 text-center text-white">
        <Lineas className="max-w-[14ch] font-titulo text-[clamp(44px,6.4vw,92px)] font-extrabold leading-[1] tracking-[-.025em]">
          Reserva el turno de tu peludo
        </Lineas>
        <Subir className="mt-9">
          <Boton href={enlaceWhatsApp()} externo>
            Escribir por WhatsApp
          </Boton>
        </Subir>
      </div>
    </section>
  );
}
