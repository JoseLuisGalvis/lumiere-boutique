// src/components/sections/AboutSection.jsx
// Bloque: identidad del estudio — header + stats + feature cards
// Fondo: foto parallax con overlay cálido

import React from "react";
import { ABOUT_STATS } from "../../constants/brand.js";
import { ABOUT_FEATURES } from "../../constants/testimonials.js";
import { SectionHeader } from "../ui/primitives.jsx";
import aboutBg from "../../assets/about.jpg";

function FeatureCard({ feature, delay }) {
  const Icon = feature.icon;
  return (
    <div className="col-12 col-sm-6" data-aos="fade-up" data-aos-delay={delay}>
      <div className="service-card-ls h-100">
        <div
          className="d-flex align-items-center justify-content-center mb-3"
          style={{
            width: 44,
            height: 44,
            borderRadius: "var(--radius-sm)",
            background: "rgba(74,94,74,0.08)",
            border: "1px solid rgba(74,94,74,0.15)",
            flexShrink: 0,
          }}
        >
          <Icon size={20} strokeWidth={1.8} color="var(--color-accent)" />
        </div>
        <div className="service-title-ls" style={{ fontSize: "1rem" }}>
          {feature.title}
        </div>
        <div
          className="service-desc-ls"
          style={{ fontSize: "0.88rem", marginBottom: 0 }}
        >
          {feature.desc}
        </div>
      </div>
    </div>
  );
}

export function AboutSection() {
  return (
    <section
      className="ls-section min-vh-100 d-flex align-items-center"
      id="nosotras"
      style={{
        backgroundImage: `url(${aboutBg})`,
        backgroundSize: "cover",
        backgroundAttachment: "fixed",
        backgroundPosition: "center",
        position: "relative",
      }}
    >
      <div className="ls-about-overlay" />

      <div
        className="container"
        style={{ position: "relative", zIndex: 1, width: "100%" }}
      >
        <div className="row align-items-center g-4 g-lg-5">
          {/* Izquierda: header + stats */}
          <div className="col-12 col-lg-5" data-aos="fade-right">
            <SectionHeader
              label="// 03 — Nosotras"
              title={
                <>
                  Seis años
                  <br />
                  de pasión
                </>
              }
              subtitle="Somos un equipo de profesionales enamoradas de lo que hacemos. Cada clienta es única y cada trabajo, una obra."
            />
            <div
              className="d-flex flex-wrap gap-3 mt-4 pt-3"
              style={{ borderTop: "1px solid var(--color-border)" }}
            >
              {ABOUT_STATS.map((stat, i) => (
                <React.Fragment key={stat.label}>
                  {i > 0 && (
                    <div
                      className="d-none d-sm-block"
                      style={{
                        width: 1,
                        background: "var(--color-border)",
                        alignSelf: "stretch",
                      }}
                    />
                  )}
                  <div>
                    <div
                      style={{
                        fontFamily: "var(--font-display)",
                        fontSize: "clamp(1.8rem, 4vw, 2.5rem)",
                        fontStyle: "italic",
                        color: "var(--color-accent)",
                        lineHeight: 1,
                      }}
                    >
                      {stat.num}
                    </div>
                    <div
                      style={{
                        fontSize: "0.68rem",
                        color: "var(--color-muted)",
                        textTransform: "uppercase",
                        letterSpacing: "0.1em",
                        marginTop: 4,
                      }}
                    >
                      {stat.label}
                    </div>
                  </div>
                </React.Fragment>
              ))}
            </div>
          </div>

          {/* Derecha: feature cards */}
          <div className="col-12 col-lg-7" data-aos="fade-left">
            <div className="row g-3">
              {ABOUT_FEATURES.map((f, i) => (
                <FeatureCard key={f.title} feature={f} delay={i * 80} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
