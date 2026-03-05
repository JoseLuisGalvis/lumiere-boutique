// src/components/booking/BookingSummary.jsx
// Responsabilidad única: mostrar el resumen progresivo de la reserva

export function BookingSummary({
  booking,
  service,
  professional,
  formattedDate,
}) {
  const items = [
    { label: "Servicio", val: service?.title, show: Boolean(service) },
    {
      label: "Profesional",
      val: professional?.name,
      show: Boolean(professional),
    },
    { label: "Fecha", val: formattedDate, show: Boolean(booking.date) },
    {
      label: "Horario",
      val: `${booking.time} hs`,
      show: Boolean(booking.time),
    },
    { label: "Nombre", val: booking.name, show: booking.name.length > 0 },
  ].filter((i) => i.show);

  return (
    <div
      className="ls-summary h-100"
      style={{
        background: "var(--color-surface)",
        border: "1px solid var(--color-border)",
        borderRadius: "var(--radius-md)",
        padding: "clamp(1.25rem, 3vw, 1.75rem)",
      }}
    >
      <div
        style={{
          fontFamily: "var(--font-display)",
          fontStyle: "italic",
          fontSize: "clamp(1.1rem, 3vw, 1.3rem)",
          marginBottom: "1.25rem",
          color: "var(--color-text)",
        }}
      >
        Tu reserva
      </div>

      {items.length === 0 ? (
        <p
          style={{
            fontSize: "0.88rem",
            color: "var(--color-muted)",
            fontStyle: "italic",
          }}
        >
          Completá los pasos para ver el resumen aquí
        </p>
      ) : (
        items.map(({ label, val }) => (
          <div
            key={label}
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 2,
              padding: "10px 0",
              borderBottom: "1px solid var(--color-border)",
            }}
          >
            <div
              style={{
                fontSize: "0.62rem",
                textTransform: "uppercase",
                letterSpacing: "0.12em",
                color: "var(--color-gold)",
                fontFamily: "var(--font-mono)",
              }}
            >
              {label}
            </div>
            <div
              style={{
                fontSize: "0.88rem",
                fontWeight: 500,
                color: "var(--color-text)",
              }}
            >
              {val}
            </div>
          </div>
        ))
      )}

      {service && (
        <div
          style={{
            marginTop: "1.25rem",
            padding: "0.75rem",
            background: "rgba(201,168,76,0.08)",
            border: "1px solid rgba(201,168,76,0.2)",
            borderRadius: "var(--radius-sm)",
            fontSize: "0.78rem",
            color: "var(--color-accent)",
            fontFamily: "var(--font-mono)",
          }}
        >
          {service.price} · {service.duration}
        </div>
      )}
    </div>
  );
}
