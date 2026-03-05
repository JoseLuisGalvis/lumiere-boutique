// src/constants/team.js

import { Palette, Sparkles, Crown, Scissors } from "lucide-react";

export const TEAM = Object.freeze([
  {
    id: "sofia",
    name: "Sofía Marchetti",
    role: "Colorista Senior",
    specialty: "Color & Mechas",
    icon: Palette,
    exp: "8 años",
  },
  {
    id: "valentina",
    name: "Valentina Ríos",
    role: "Especialista Capilar",
    specialty: "Keratina & Tratamientos",
    icon: Sparkles,
    exp: "6 años",
  },
  {
    id: "camila",
    name: "Camila Ferreira",
    role: "Estilista & Maquilladora",
    specialty: "Peinados & Maquillaje",
    icon: Crown,
    exp: "5 años",
  },
  {
    id: "lucia",
    name: "Lucía Herrera",
    role: "Estilista Integral",
    specialty: "Corte & Diseño",
    icon: Scissors,
    exp: "4 años",
  },
]);
