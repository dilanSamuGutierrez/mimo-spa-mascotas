"use client";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Logo } from "@/components/base/Doodles";
import { enlaces, enlaceWhatsApp, negocio } from "@/datos/negocio";

export default function Nav() {
  const [solida, setSolida] = useState(false);
  const [abierto, setAbierto] = useState(false);

  useEffect(() => {
    const revisar = () => setSolida(scrollY > 24);
    revisar();
    addEventListener("scroll", revisar, { passive: true });
    return () => removeEventListener("scroll", revisar);
  }, []);

  useEffect(() => {
    if (!abierto) return;
    const cerrar = (e: KeyboardEvent) => e.key === "Escape" && setAbierto(false);
    addEventListener("keydown", cerrar);
    return () => removeEventListener("keydown", cerrar);
  }, [abierto]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow] duration-500 ${
        solida || abierto ? "bg-fondo/95 shadow-[0_1px_0_var(--color-linea)] backdrop-blur" : ""
      }`}
    >
      <div className="mx-auto grid h-[76px] max-w-[1320px] grid-cols-[1fr_auto_1fr] items-center px-5 md:px-8">
        <nav aria-label="Principal" className="hidden gap-7 text-[15px] font-medium md:flex">
          {enlaces.map((e) => (
            <a key={e.href} href={e.href} className="relative py-1 after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:origin-left after:scale-x-0 after:rounded-full after:bg-acento after:transition-transform after:duration-300 hover:after:scale-x-100">
              {e.texto}
            </a>
          ))}
        </nav>
        <button
          type="button"
          className="grid size-11 place-items-center rounded-full md:hidden"
          aria-label={abierto ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={abierto}
          aria-controls="menu-movil"
          onClick={() => setAbierto((v) => !v)}
        >
          {abierto ? <X size={22} /> : <Menu size={22} />}
        </button>

        <a href="#inicio" aria-label="mimo. inicio" className="justify-self-center">
          <Logo />
        </a>

        <div className="flex items-center justify-end gap-5">
          <span className="hidden text-sm text-suave lg:inline">{negocio.barrio} · con cita</span>
          <a
            href={enlaceWhatsApp()}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-acento px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-acento-oscuro md:px-5"
          >
            Reservar
          </a>
        </div>
      </div>

      <nav
        id="menu-movil"
        aria-label="Menú móvil"
        hidden={!abierto}
        className="border-t border-linea bg-fondo px-5 pb-8 pt-4 md:hidden"
      >
        <ul className="grid gap-1">
          {enlaces.map((e) => (
            <li key={e.href}>
              <a href={e.href} onClick={() => setAbierto(false)} className="block py-3 font-titulo text-3xl font-bold">
                {e.texto}
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm text-suave">{negocio.direccion}</p>
      </nav>
    </header>
  );
}
