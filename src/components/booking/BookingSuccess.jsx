// src/components/booking/BookingSuccess.jsx
// Responsabilidad única: pantalla de éxito post-confirmación

import { SuccessCheck } from "../ui/primitives.jsx";

export function BookingSuccess({
  service,
  professional,
  formattedDate,
  time,
  onWhatsApp,
  onEmail,
  onReset,
}) {
  return (
    <div className="text-center py-4 py-md-5" data-aos="zoom-in">
      <SuccessCheck />
      <h3
        style={{
          fontFamily: "var(--font-display)",
          fontStyle: "italic",
          fontSize: "clamp(2rem, 6vw, 3rem)",
          marginBottom: "0.5rem",
        }}
      >
        ¡Turno Reservado! 💛
      </h3>
      <p
        style={{
          color: "var(--color-muted)",
          fontStyle: "italic",
          fontSize: "1rem",
          marginBottom: "0.25rem",
        }}
      >
        {formattedDate} · {time} hs
      </p>
      <p
        style={{
          color: "var(--color-accent)",
          fontFamily: "var(--font-mono)",
          fontSize: "0.82rem",
          marginBottom: "2rem",
        }}
      >
        {service?.title} · {professional?.name}
      </p>
      <p
        style={{
          fontSize: "0.88rem",
          color: "var(--color-muted)",
          maxWidth: 400,
          margin: "0 auto 2rem",
          lineHeight: 1.8,
        }}
      >
        Confirmá el turno para que podamos prepararnos y tenerte todo listo para
        tu visita. ✨
      </p>

      {/* Botones: stack en mobile, grid en sm+ */}
      <div
        className="row g-2 justify-content-center mb-3"
        style={{ maxWidth: 480, margin: "0 auto 1.5rem" }}
      >
        <div className="col-12 col-sm-6">
          <button className="btn-wa w-100" onClick={onWhatsApp}>
            📱 Confirmar por WhatsApp
          </button>
        </div>
        <div className="col-12 col-sm-6">
          <button className="btn-gold w-100" onClick={onEmail}>
            📧 Confirmar por E-mail
          </button>
        </div>
      </div>

      <button className="btn-outline-ls" onClick={onReset}>
        Reservar otro turno
      </button>
    </div>
  );
}
