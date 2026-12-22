import Portada from "@/components/landing/Portada";
import Metodo from "@/components/landing/Metodo";
import Lamina from "@/components/landing/Lamina";
import Niveles from "@/components/landing/Niveles";
import Experiencia from "@/components/landing/Experiencia";
import Cruce from "@/components/landing/Cruce";
import Barrido from "@/components/landing/Barrido";
import ProfesEntrada from "@/components/landing/ProfesEntrada";
import Profesionales from "@/components/landing/Profesionales";
import Equipamiento from "@/components/landing/Equipamiento";
import Sucursales from "@/components/landing/Sucursales";
import Membresias from "@/components/landing/Membresias";
import Academia from "@/components/landing/Academia";
import Franquicias from "@/components/landing/Franquicias";

// La landing B2C: los bloques del documento de Gerardo, en el orden de su boceto (15-dic-2026).
//   Portada (video, cuatro tiempos y el sol con los indicadores) · Método + selector por edad ·
//   Niveles · Experiencia (3 pilares) · Profesionales · Equipamiento · Sucursales ·
//   Membresías · Academia · Franquicias. El cierre («Empezá hoy») y la bio van en el Footer.
// Luz: papel de base; en verde los niveles, en foto los pilares y la fachada, en corteza
// franquicias y en noche el pie.
export default function Landing() {
  return (
    <>
      <Portada />
      <Metodo />
      <Lamina />
      <Niveles />
      <Experiencia />
      <Cruce />
      <Profesionales />
      <ProfesEntrada />
      <Equipamiento />
      <Sucursales />
      <Membresias />
      <Academia />
      <Franquicias />
      <Barrido />
    </>
  );
}
