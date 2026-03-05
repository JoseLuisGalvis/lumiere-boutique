// src/constants/testimonials.js
// ABOUT_FEATURES: emojis reemplazados por componentes Lucide (Trophy, Scan, Leaf, GraduationCap)

import { Trophy, ScanLine, Leaf, GraduationCap } from "lucide-react";

export const TESTIMONIALS = Object.freeze([
  {
    id: "ana",
    name: "Ana L.",
    service: "Color & Mechas",
    text: "El balayage quedó exactamente como lo imaginé. Sofía es un genio, me explicó todo el proceso y el resultado superó mis expectativas.",
    stars: 5,
  },
  {
    id: "martina",
    name: "Martina G.",
    service: "Keratina",
    text: "Llevo tres años viniendo a hacerme la keratina acá. No hay comparación con otros lugares. El cabello queda sedoso por meses.",
    stars: 5,
  },
  {
    id: "florencia",
    name: "Florencia R.",
    service: "Peinado de Novia",
    text: "Me hicieron el peinado de mi casamiento y fue perfecto. Aguantó toda la noche, llovió y no se movió ni un pelo. Gracias infinitas.",
    stars: 5,
  },
  {
    id: "paula",
    name: "Paula M.",
    service: "Maquillaje",
    text: "El maquillaje de egresadas fue increíble. Todas mis amigas me preguntaron dónde me había maquillado. Las recomiendo al 100%.",
    stars: 5,
  },
]);

export const ABOUT_FEATURES = Object.freeze([
  {
    icon: Trophy,
    title: "Productos Premium",
    desc: "Trabajamos exclusivamente con Wella, Schwarzkopf, Kerastase y L'Oréal Professionnel.",
  },
  {
    icon: ScanLine,
    title: "Diagnóstico Capilar",
    desc: "Cada visita comienza con un análisis personalizado de tu cabello y objetivos.",
  },
  {
    icon: Leaf,
    title: "Técnicas Sustentables",
    desc: "Coloraciones orgánicas y tratamientos sin amoníaco que cuidan tu cabello y el ambiente.",
  },
  {
    icon: GraduationCap,
    title: "Formación Continua",
    desc: "Nuestro equipo se capacita cada temporada en Buenos Aires, Madrid y São Paulo.",
  },
]);

export const MARQUEE_ITEMS = Object.freeze([
  "Corte & Peinado",
  "Color & Mechas",
  "Keratina",
  "Balayage",
  "Peinados de Novia",
  "Maquillaje Profesional",
  "Diseño de Cejas",
  "Nail Art",
  "Tratamientos Capilares",
]);

export const NAV_LINKS = Object.freeze([
  { href: "#hero", label: "Inicio", id: "hero" },
  { href: "#servicios", label: "Servicios", id: "servicios" },
  { href: "#turnos", label: "Turnos", id: "turnos" },
  { href: "#nosotras", label: "Nosotras", id: "nosotras" },
  { href: "#equipo", label: "Equipo", id: "equipo" },
  { href: "#testimonials", label: "Testimonios", id: "testimonials" },
  { href: "#contacto", label: "Contacto", id: "contacto" },
]);
