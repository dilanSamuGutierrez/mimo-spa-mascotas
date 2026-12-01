import { Mail, MapPin, MessageCircle } from "lucide-react";
import { Logo, Trazos } from "@/components/base/Doodles";
import { enlaces, enlaceMapa, enlaceWhatsApp, negocio, servicios } from "@/datos/negocio";

export default function Pie() {
  return (
    <footer className="bg-[#fff2e0] px-5 pb-8 pt-[clamp(64px,8vw,110px)] md:px-8">
      <div className="mx-auto max-w-[1320px]">
        <div className="grid gap-12 lg:grid-cols-[1fr_1fr_1fr_1.3fr]">
          <div>
            <p className="font-bold">Navegación</p>
            <ul className="mt-4 grid gap-3 text-suave">
              {enlaces.map((e) => (
                <li key={e.href}>
                  <a href={e.href} className="transition-colors hover:text-tinta">{e.texto}</a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="font-bold">Servicios</p>
            <ul className="mt-4 grid gap-3 text-suave">
              {servicios.map((s) => (
                <li key={s.clave}>
                  <a href="#servicios" className="transition-colors hover:text-tinta">{s.titulo}</a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="font-bold">Horario</p>
            <ul className="mt-4 grid gap-3 text-suave">
              {negocio.horario.map((h) => (
                <li key={h.dias}>
                  <span className="block text-tinta">{h.dias}</span>
                  {h.horas}
                </li>
              ))}
            </ul>
          </div>
          <div className="relative rounded-[28px] bg-papel p-7">
            <Trazos color="var(--color-miel)" className="absolute -right-3 -top-8 w-20 rotate-12" />
            <p className="font-titulo text-2xl font-extrabold">Hablemos</p>
            <ul className="mt-5 grid gap-4">
              <li>
                <a href={enlaceWhatsApp()} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 hover:text-acento">
                  <MessageCircle size={20} className="text-acento" /> WhatsApp {negocio.telefonoVisible}
                </a>
              </li>
              <li>
                <a href={`mailto:${negocio.correo}`} className="inline-flex items-center gap-3 hover:text-acento">
                  <Mail size={20} className="text-acento" /> {negocio.correo}
                </a>
              </li>
              <li>
                <a href={enlaceMapa} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 hover:text-acento">
                  <MapPin size={20} className="shrink-0 text-acento" /> {negocio.direccion}
                </a>
              </li>
            </ul>
            <p className="mt-6 text-xs text-suave">Dirección, teléfono, correo, horario y precios son datos de ejemplo.</p>
          </div>
        </div>

        <div className="mt-16 flex flex-wrap items-end justify-between gap-6 border-t border-linea pt-8">
          <a href="#inicio" aria-label="Volver al inicio">
            <Logo className="text-[clamp(64px,10vw,140px)]" />
          </a>
          <p className="text-sm text-suave">
            Demo conceptual diseñada y desarrollada por <span className="font-semibold text-tinta">DILNIC Studio</span> · 2026
          </p>
        </div>
      </div>
    </footer>
  );
}
