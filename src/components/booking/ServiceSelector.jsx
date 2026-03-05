// src/components/booking/ServiceSelector.jsx
// Responsabilidad única: renderizar y manejar la selección de servicio

import { SERVICES } from "../../constants/services.js";

export function ServiceSelector({ selected, onSelect }) {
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
        ¿Qué servicio querés hoy?
      </div>
      <p className="ls-step-sub">Seleccioná uno para continuar</p>

      {/* Bootstrap grid: 1 col mobile, 2 col sm, auto-fill desde md */}
      <div className="row g-2 g-md-3">
        {SERVICES.map((svc) => {
          const Icon = svc.icon;
          return (
            <div key={svc.id} className="col-12 col-sm-6 col-lg-4">
              <button
                className={`ls-service-option w-100 h-100${selected === svc.id ? " selected" : ""}`}
                onClick={() => onSelect(svc.id)}
                aria-pressed={selected === svc.id}
              >
                <span className="ls-option-icon">
                  <Icon size={22} strokeWidth={1.8} />
                </span>
                <div>
                  <div className="ls-option-name">{svc.title}</div>
                  <div className="ls-option-price">
                    {svc.price} · {svc.duration}
                  </div>
                </div>
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
