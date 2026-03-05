// src/components/sections/TestimonialsSection.jsx
// Fondo: foto parallax · overlay oscuro · BS5 responsive · AOS escalonado

import { TESTIMONIALS } from "../../constants/testimonials.js";
import { SectionHeader } from "../ui/primitives.jsx";
import testimonialsBg from "../../assets/testimonials.jpeg";

function TestimonialCard({ t, delay }) {
  return (
    <div
      className="col-12 col-sm-6 col-lg-3"
      data-aos="fade-up"
      data-aos-delay={delay}
    >
      <article className="testimonial-card-ls h-100 d-flex flex-column">
        <div className="testimonial-stars-ls mb-2">{"★".repeat(t.stars)}</div>
        <p className="testimonial-text-ls flex-grow-1">"{t.text}"</p>
        <footer className="mt-auto">
          <div className="testimonial-author-ls">{t.name}</div>
          <div className="testimonial-service-ls mt-1">{t.service}</div>
        </footer>
      </article>
    </div>
  );
}

export function TestimonialsSection() {
  return (
    <section
      className="ls-section min-vh-100 d-flex align-items-center"
      id="testimonials"
      style={{
        backgroundImage: `url(${testimonialsBg})`,
        backgroundSize: "cover",
        backgroundAttachment: "fixed",
        backgroundPosition: "center",
        position: "relative",
      }}
    >
      {/* Overlay — clase utilitaria para poder ajustar en mobile via CSS */}
      <div className="ls-testimonials-overlay" />

      <div
        className="container"
        style={{ position: "relative", zIndex: 1, width: "100%" }}
      >
        {/* Header */}
        <div
          className="row justify-content-center mb-4 mb-md-5"
          data-aos="fade-up"
        >
          <div className="col-12 col-md-8 col-lg-6 text-center">
            <SectionHeader
              label="// 05 — Clientas"
              title="Lo que dicen ellas"
              centered
            />
          </div>
        </div>

        {/* Cards: 1 col xs → 2 col sm → 4 col lg */}
        <div className="row g-3 g-md-4">
          {TESTIMONIALS.map((t, i) => (
            <TestimonialCard key={t.id} t={t} delay={i * 100} />
          ))}
        </div>
      </div>
    </section>
  );
}
