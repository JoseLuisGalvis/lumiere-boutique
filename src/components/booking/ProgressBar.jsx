// src/components/booking/ProgressBar.jsx
// Responsabilidad única: indicador visual de progreso del wizard

export function ProgressBar({ step, total }) {
  const percent = Math.round(((step + 1) / total) * 100);

  return (
    <div className="mb-4">
      <div className="d-flex justify-content-between align-items-center mb-2">
        <span
          style={{
            fontSize: "0.7rem",
            color: "var(--color-muted)",
            fontFamily: "var(--font-mono)",
            textTransform: "uppercase",
            letterSpacing: "0.1em",
          }}
        >
          Paso {step + 1} de {total}
        </span>
        <span
          style={{
            fontSize: "0.7rem",
            color: "var(--color-gold)",
            fontFamily: "var(--font-mono)",
            fontWeight: 700,
          }}
        >
          {percent}%
        </span>
      </div>

      {/* Bootstrap progress bar con color custom */}
      <div
        className="progress"
        style={{
          height: 2,
          borderRadius: 1,
          background: "var(--color-border)",
        }}
        role="progressbar"
        aria-valuenow={percent}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div
          className="progress-bar"
          style={{
            width: `${percent}%`,
            background:
              "linear-gradient(90deg, var(--color-accent), var(--color-gold))",
            transition: "width 0.4s ease",
            borderRadius: 1,
          }}
        />
      </div>
    </div>
  );
}
