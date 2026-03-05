// src/components/sections/TeamSection.jsx
// Fondo: var(--color-surface) · BS5 responsive · AOS escalonado

import { TEAM } from "../../constants/team.js";
import { SectionHeader } from "../ui/primitives.jsx";

function TeamCard({ member, delay }) {
  const Icon = member.icon;
  return (
    <div
      className="col-6 col-sm-6 col-lg-3"
      data-aos="fade-up"
      data-aos-delay={delay}
    >
      <div className="team-card h-100 d-flex flex-column align-items-center text-center">
        {/* Avatar circular */}
        <div
          className="d-flex align-items-center justify-content-center mb-3 rounded-circle flex-shrink-0"
          style={{
            width: 68,
            height: 68,
            background: "rgba(201,168,76,0.10)",
            border: "2px solid rgba(201,168,76,0.30)",
          }}
        >
          <Icon size={28} strokeWidth={1.6} color="var(--color-gold)" />
        </div>

        <div className="team-name">{member.name}</div>
        <div className="team-role mt-1">{member.role}</div>
        <div className="team-spec mt-2">{member.specialty}</div>

        {/* Badge experiencia — pegado al fondo de la card */}
        <div className="mt-auto pt-3">
          <span className="ls-exp-badge">{member.exp} de experiencia</span>
        </div>
      </div>
    </div>
  );
}

export function TeamSection() {
  return (
    <section
      className="ls-section min-vh-100 d-flex align-items-center ls-team-bg"
      id="equipo"
    >
      <div className="container">
        {/* Header centrado */}
        <div
          className="row justify-content-center mb-4 mb-md-5"
          data-aos="fade-up"
        >
          <div className="col-12 col-md-8 col-lg-6 text-center">
            <SectionHeader
              label="// 04 — Nuestro Equipo"
              title="Las que hacen la magia"
              centered
            />
          </div>
        </div>

        {/* Grid: 2 col mobile, 2 col sm, 4 col lg */}
        <div className="row g-3 g-md-4 justify-content-center">
          {TEAM.map((member, i) => (
            <TeamCard key={member.id} member={member} delay={i * 100} />
          ))}
        </div>
      </div>
    </section>
  );
}
