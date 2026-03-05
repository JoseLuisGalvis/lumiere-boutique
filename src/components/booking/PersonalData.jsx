// src/components/booking/PersonalData.jsx
// Responsabilidad única: captura de datos personales del cliente

import { Field } from "../ui/primitives.jsx";

export function PersonalData({ booking, onUpdate }) {
  return (
    <div data-aos="fade-up">
      <div
        style={{
          fontFamily: "var(--font-display)",
          fontStyle: "italic",
          fontSize: "clamp(1.2rem, 3vw, 1.4rem)",
          marginBottom: "0.25rem",
        }}
      >
        Tus datos
      </div>
      <p className="ls-step-sub">
        Para confirmar tu turno necesitamos un poco más de info
      </p>

      <div className="row g-3">
        <div className="col-12 col-sm-6">
          <Field
            label="Nombre completo"
            placeholder="Tu nombre"
            value={booking.name}
            onChange={(v) => onUpdate("name", v)}
            required
          />
        </div>
        <div className="col-12 col-sm-6">
          <Field
            label="Teléfono / WhatsApp"
            placeholder="+54 9 11 xxxx xxxx"
            value={booking.phone}
            onChange={(v) => onUpdate("phone", v)}
            required
          />
        </div>
        <div className="col-12">
          <Field
            label="E-mail"
            type="email"
            placeholder="tu@email.com"
            value={booking.email}
            onChange={(v) => onUpdate("email", v)}
            required
          />
        </div>
        <div className="col-12">
          <Field
            label="¿Alguna consulta?"
            placeholder="Contanos lo que necesitás..."
            value={booking.notes}
            onChange={(v) => onUpdate("notes", v)}
            multiline
          />
        </div>
      </div>
    </div>
  );
}
