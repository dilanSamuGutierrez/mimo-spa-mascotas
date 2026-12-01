"use client";
import { useRef } from "react";
import { gsap, SplitText, useGSAP, reducido } from "@/lib/gsap";

// Titular que entra por líneas desde una máscara
export function Lineas({
  as = "h2",
  alCargar = false,
  className,
  children,
}: {
  as?: React.ElementType;
  alCargar?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);
  const Tag = as;
  useGSAP(
    () => {
      if (reducido() || !ref.current) return;
      SplitText.create(ref.current, {
        type: "lines",
        mask: "lines",
        autoSplit: true,
        onSplit: (s) =>
          gsap.from(s.lines, {
            yPercent: 110,
            duration: 1.1,
            ease: "power4.out",
            stagger: 0.09,
            delay: alCargar ? 0.15 : 0,
            scrollTrigger: alCargar ? undefined : { trigger: ref.current, start: "top 88%", once: true },
          }),
      });
    },
    { scope: ref },
  );
  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}

// Aparece subiendo; con grupo anima a los hijos en cascada
export function Subir({
  grupo = false,
  alCargar = false,
  retraso = 0,
  className,
  children,
  as = "div",
}: {
  grupo?: boolean;
  alCargar?: boolean;
  retraso?: number;
  className?: string;
  children: React.ReactNode;
  as?: React.ElementType;
}) {
  const ref = useRef<HTMLElement>(null);
  const Tag = as;
  useGSAP(
    () => {
      if (!ref.current) return;
      const objetivos = grupo ? Array.from(ref.current.children) : ref.current;
      if (reducido()) {
        gsap.set(objetivos, { opacity: 1 });
        return;
      }
      gsap.fromTo(
        objetivos,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: "power3.out",
          stagger: grupo ? 0.1 : 0,
          delay: retraso,
          scrollTrigger: alCargar ? undefined : { trigger: ref.current, start: "top 90%", once: true },
        },
      );
    },
    { scope: ref },
  );
  return (
    <Tag ref={ref} className={className} {...(grupo ? { "data-revelar-grupo": "" } : { "data-revelar": "" })}>
      {children}
    </Tag>
  );
}

// Imagen que se desplaza dentro de su caja. El hijo debe medir ~125 % de alto
export function Parallax({ fuerza = 0.1, className, children }: { fuerza?: number; className?: string; children: React.ReactNode }) {
  const caja = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    if (reducido() || !caja.current) return;
    gsap.fromTo(
      caja.current.firstElementChild,
      { yPercent: -fuerza * 100 },
      {
        yPercent: fuerza * 100,
        ease: "none",
        scrollTrigger: { trigger: caja.current, start: "top bottom", end: "bottom top", scrub: true },
      },
    );
  });
  return <div ref={caja} className={`relative overflow-hidden ${className ?? ""}`}>{children}</div>;
}
