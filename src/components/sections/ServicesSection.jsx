// src/components/sections/ServicesSection.jsx

import {
  Scissors,
  Palette,
  Sparkles,
  Activity,
  Crown,
  Brush,
  Feather,
  Hand,
} from "lucide-react";

import { SERVICES } from "../../constants/services";
import servicesBg from "../../assets/services.jpeg";

const iconMap = {
  scissors: Scissors,
  palette: Palette,
  sparkles: Sparkles,
  activity: Activity,
  crown: Crown,
  brush: Brush,
  feather: Feather,
  hand: Hand,
};

export function ServicesSection() {
  return (
    <section
      id="servicios"
      className="py-5 position-relative"
      style={{
        backgroundImage: `
          linear-gradient(rgba(250,248,244,0.25), rgba(250,248,244,0.3)),
          url(${servicesBg})
        `,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="container">
        {/* Header */}
        <div className="text-center mb-5 px-3 px-md-0">
          <h2 className="fw-bold">Nuestros Servicios</h2>
          <p className="text-muted mb-0">
            Experiencias diseñadas para realzar tu imagen y potenciar tu
            confianza.
          </p>
        </div>

        {/* Grid Mobile First */}
        <div className="row g-4">
          {SERVICES.map((service) => {
            const Icon = iconMap[service.icon];

            return (
              <div key={service.id} className="col-12 col-md-6 col-lg-4">
                <div className="service-card-ls d-flex flex-column h-100">
                  {/* Icon */}
                  <div className="service-icon-ls text-center">
                    {Icon && <Icon size={34} strokeWidth={1.5} />}
                  </div>

                  <h5 className="service-title-ls text-center">
                    {service.title}
                  </h5>

                  <p className="service-desc-ls flex-grow-1 text-center">
                    {service.desc}
                  </p>

                  {/* Highlight UX */}
                  <div className="small text-muted text-center mb-3">
                    {service.highlight}
                  </div>

                  <div className="service-meta-ls">
                    <span className="service-price-ls">{service.price}</span>
                    <span className="service-duration-ls">
                      {service.duration}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
