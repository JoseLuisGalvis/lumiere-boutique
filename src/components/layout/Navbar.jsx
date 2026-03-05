// src/components/layout/Navbar.jsx

import { useState } from "react";
import { Menu, X, Calendar } from "lucide-react";
import { BRAND } from "../../constants/brand.js";
import { NAV_LINKS } from "../../constants/testimonials.js";

export function Navbar({ onBookClick }) {
  const [isOpen, setIsOpen] = useState(false);

  const handleToggle = () => setIsOpen((prev) => !prev);
  const handleClose = () => setIsOpen(false);

  return (
    <nav className="ls-nav" role="navigation" aria-label="Navegación principal">
      <div className="container d-flex align-items-center justify-content-between h-100">
        {/* ── Logo con branding de marca ── */}
        <a className="ls-logo" href="#hero" onClick={handleClose}>
          {BRAND.name.split(" ")[0]}
          <span> {BRAND.name.split(" ")[1]}</span>
        </a>

        {/* ── Links desktop ── */}
        <div className={`nav-links-ls${isOpen ? " open" : ""}`}>
          {NAV_LINKS.map((link) => (
            <a key={link.id} href={link.href} onClick={handleClose}>
              {link.label}
            </a>
          ))}
          <a
            className="btn-nav-ls"
            href="#turnos"
            onClick={(e) => {
              e.preventDefault();
              handleClose();
              onBookClick?.();
            }}
          >
            <Calendar size={14} strokeWidth={2} style={{ marginRight: 6 }} />
            Reservar
          </a>
        </div>

        {/* ── Hamburger mobile ── */}
        <button
          className="hamburger-ls"
          onClick={handleToggle}
          aria-expanded={isOpen}
          aria-label={isOpen ? "Cerrar menú" : "Abrir menú"}
        >
          {isOpen ? (
            <X size={22} color="var(--color-accent)" />
          ) : (
            <>
              <span />
              <span />
              <span />
            </>
          )}
        </button>
      </div>
    </nav>
  );
}
