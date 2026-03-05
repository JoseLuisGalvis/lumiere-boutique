// src/components/sections/HeroSections.jsx

import { BRAND, STATS } from "../../constants/brand";
import { Calendar, ArrowRight } from "lucide-react";
import heroImage from "../../assets/hero.jpeg";

export function HeroSections({ onBookClick }) {
  return (
    <section
      id="hero"
      className="d-flex align-items-center"
      style={{
        minHeight: "100vh",
        backgroundImage: `
          linear-gradient(rgba(255,255,255,0.25), rgba(255,255,255,0.3)),
          url(${heroImage})
        `,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div className="container">
        <div className="row align-items-center g-5">
          {/* Texto */}
          <div className="col-12 col-lg-6 text-center text-lg-start">
            <h1 className="display-4 fw-bold mb-3">{BRAND.name}</h1>

            <p className="lead text-muted mb-4">{BRAND.tagline}</p>

            {/* Botones */}
            <div className="d-flex flex-column flex-sm-row gap-3 justify-content-center justify-content-lg-start mb-4">
              <button
                type="button"
                onClick={onBookClick}
                className="btn btn-dark btn-lg d-flex align-items-center justify-content-center gap-2"
              >
                <Calendar size={18} />
                Reservar Turno
              </button>

              <a
                href="#servicios"
                className="btn btn-outline-dark btn-lg d-flex align-items-center justify-content-center gap-2"
              >
                Ver Servicios
                <ArrowRight size={18} />
              </a>
            </div>

            {/* Stats dinámicas */}
            <div className="row g-3 mt-4">
              {STATS.map((stat, index) => (
                <div key={index} className="col-6 col-md-4">
                  <div className="bg-white border rounded-3 py-3 px-2 h-100 shadow-sm text-center">
                    <div className="fw-bold fs-5">{stat.num}</div>
                    <div className="small text-muted">{stat.label}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Espacio visual (vacío en desktop si quieres aire) */}
          <div className="col-12 col-lg-6 d-none d-lg-block" />
        </div>
      </div>
    </section>
  );
}
