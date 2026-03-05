// src/components/booking/ProSelector.jsx
// Responsabilidad única: renderizar y manejar la selección de profesional

import { TEAM } from "../../constants/team.js";

export function ProSelector({ selected, onSelect }) {
  return (
    <div className="mt-4" data-aos="fade-up" data-aos-delay="100">
      <div
        style={{
          fontFamily: "var(--font-display)",
          fontStyle: "italic",
          fontSize: "clamp(1.2rem, 3vw, 1.4rem)",
          marginBottom: "0.25rem",
        }}
      >
        ¿Con quién querés trabajar?
      </div>
      <p className="ls-step-sub">
        Todas nuestras profesionales son certificadas
      </p>

      {/* 2 col mobile, 4 col desde sm */}
      <div className="row g-2 g-md-3">
        {TEAM.map((pro) => {
          const Icon = pro.icon;
          const isSelected = selected === pro.id;
          return (
            <div key={pro.id} className="col-6 col-sm-3">
              <button
                onClick={() => onSelect(pro.id)}
                className="w-100 h-100"
                aria-pressed={isSelected}
                style={{
                  border: isSelected
                    ? "2px solid var(--color-gold)"
                    : "1.5px solid var(--color-border)",
                  borderRadius: "var(--radius-md)",
                  padding: "clamp(0.75rem, 2vw, 1.5rem) 0.75rem",
                  background: isSelected
                    ? "rgba(201,168,76,0.06)"
                    : "transparent",
                  cursor: "pointer",
                  textAlign: "center",
                  transition: "all var(--transition)",
                }}
              >
                <div
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: "50%",
                    background: isSelected
                      ? "rgba(201,168,76,0.15)"
                      : "var(--color-surface)",
                    border: isSelected
                      ? "2px solid var(--color-gold)"
                      : "1px solid var(--color-border)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    margin: "0 auto 0.6rem",
                    transition: "all var(--transition)",
                    color: "var(--color-gold)",
                  }}
                >
                  <Icon size={22} strokeWidth={1.8} />
                </div>
                <div
                  style={{
                    fontFamily: "var(--font-display)",
                    fontStyle: "italic",
                    fontSize: "clamp(0.82rem, 2vw, 0.95rem)",
                    fontWeight: 600,
                    marginBottom: 2,
                    color: "var(--color-text)",
                  }}
                >
                  {pro.name.split(" ")[0]}
                </div>
                <div
                  style={{
                    fontSize: "0.65rem",
                    color: "var(--color-gold)",
                    fontFamily: "var(--font-mono)",
                    textTransform: "uppercase",
                    letterSpacing: "0.06em",
                  }}
                >
                  {pro.exp}
                </div>
                <div
                  style={{
                    fontSize: "0.68rem",
                    color: "var(--color-muted)",
                    marginTop: 3,
                  }}
                >
                  {pro.specialty}
                </div>
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
