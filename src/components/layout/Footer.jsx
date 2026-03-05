// src/components/layout/Footer.jsx

import { Phone, Mail, MapPin, Instagram } from "lucide-react";
import { BRAND } from "../../constants/brand.js";
import { NAV_LINKS } from "../../constants/testimonials.js";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="ls-footer">
      <div className="container">
        <div className="row g-4 g-lg-5">
          {/* ── Col 1: Marca ── */}
          <div className="col-12 col-sm-6 col-lg-3 text-center text-sm-start">
            <div className="ls-footer-logo">
              {BRAND.name.split(" ")[0]}
              <span> {BRAND.name.split(" ")[1]}</span>
            </div>
            <p className="ls-footer-tagline mt-2">{BRAND.tagline}</p>
          </div>

          {/* ── Col 2: Navegación (igual que Navbar) ── */}
          <div className="col-12 col-sm-6 col-lg-3 text-center text-sm-start">
            <div className="ls-footer-col-title mb-3">Navegación</div>
            {NAV_LINKS.map((link) => (
              <a key={link.id} href={link.href} className="ls-footer-link">
                {link.label}
              </a>
            ))}
          </div>

          {/* ── Col 3: Contacto ── */}
          <div className="col-12 col-sm-6 col-lg-3 text-center text-sm-start">
            <div className="ls-footer-col-title mb-3">Contacto</div>
            <div className="d-flex align-items-start justify-content-center justify-content-sm-start gap-2 mb-3">
              <Phone
                size={15}
                style={{
                  color: "var(--color-gold)",
                  flexShrink: 0,
                  marginTop: 2,
                }}
              />
              <span className="ls-footer-link mb-0">+{BRAND.phone}</span>
            </div>
            <div className="d-flex align-items-start justify-content-center justify-content-sm-start gap-2 mb-3">
              <Mail
                size={15}
                style={{
                  color: "var(--color-gold)",
                  flexShrink: 0,
                  marginTop: 2,
                }}
              />
              <span className="ls-footer-link mb-0">{BRAND.email}</span>
            </div>
            <div className="d-flex align-items-start justify-content-center justify-content-sm-start gap-2">
              <MapPin
                size={15}
                style={{
                  color: "var(--color-gold)",
                  flexShrink: 0,
                  marginTop: 2,
                }}
              />
              <span className="ls-footer-link mb-0">{BRAND.address}</span>
            </div>
          </div>

          {/* ── Col 4: Redes ── */}
          <div className="col-12 col-sm-6 col-lg-3 text-center text-sm-start">
            <div className="ls-footer-col-title mb-3">Redes</div>
            <a
              href={BRAND.igDmBase}
              target="_blank"
              rel="noopener noreferrer"
              className="d-inline-flex align-items-center gap-2 ls-footer-link"
            >
              <Instagram size={16} color="var(--color-gold)" />
              {BRAND.instagram}
            </a>
            <p
              className="mt-3"
              style={{
                fontSize: "0.72rem",
                color: "rgba(255,255,255,0.4)",
                fontFamily: "var(--font-mono)",
              }}
            >
              {BRAND.hours}
            </p>
          </div>
        </div>

        <hr className="ls-footer-divider" />

        <div className="d-flex flex-column flex-sm-row justify-content-between align-items-center gap-2">
          <p className="ls-footer-copy mb-0">
            © {currentYear} {BRAND.name}. Todos los derechos reservados.
          </p>
          <p className="ls-footer-copy mb-0">{BRAND.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
