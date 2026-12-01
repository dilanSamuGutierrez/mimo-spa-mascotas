import Nav from "@/components/secciones/Nav";
import Hero from "@/components/secciones/Hero";
import Equipo from "@/components/secciones/Equipo";
import Servicios from "@/components/secciones/Servicios";
import Historia from "@/components/secciones/Historia";
import Visita from "@/components/secciones/Visita";
import Precios from "@/components/secciones/Precios";
import Llamado from "@/components/secciones/Llamado";
import Preguntas from "@/components/secciones/Preguntas";
import Pie from "@/components/secciones/Pie";

export default function Inicio() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Servicios />
        <Equipo />
        <Historia />
        <Visita />
        <Precios />
        <Llamado />
        <Preguntas />
      </main>
      <Pie />
    </>
  );
}
