// src/components/layout/WhatsAppFAB.jsx

import { MessageCircle } from "lucide-react";
import { BRAND } from "../../constants/brand";

export function WhatsAppFAB() {
  const message = "Hola, quisiera reservar un turno.";
  const whatsappURL = `${BRAND.whatsappBase}?text=${encodeURIComponent(message)}`;

  return (
    <a
      href={whatsappURL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contactar por WhatsApp"
      className="
        position-fixed
        d-flex
        align-items-center
        justify-content-center
        rounded-circle
        shadow
      "
      style={{
        right: "1rem",
        bottom: "calc(1rem + env(safe-area-inset-bottom))",
        width: "clamp(48px, 12vw, 60px)",
        height: "clamp(48px, 12vw, 60px)",
        backgroundColor: "#25D366",
        color: "white",
        zIndex: 1050,
      }}
    >
      <MessageCircle size={22} />
    </a>
  );
}
