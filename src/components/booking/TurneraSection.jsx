// src/components/sections/TurneraSection.jsx
// Responsabilidad única: sección contenedora del wizard de turnos

import { SectionHeader } from "../ui/primitives.jsx";
import { BookingWizard } from "../booking/BookingWizard.jsx";

export function TurneraSection({ onToast }) {
  return (
    <section className="ls-section ls-turnera-bg" id="turnos">
      <div className="container">
        {/* Header de sección */}
        <div className="row mb-4 mb-md-5">
          <div className="col-12 col-lg-7" data-aos="fade-right">
            <SectionHeader
              label="// 02 — Turnos Online"
              title={<>Reservá en 2 minutos</>}
              subtitle="Sin llamadas, sin esperas. Elegí el servicio, tu profesional favorita y recibí confirmación al instante."
            />
          </div>
        </div>

        {/* Wizard */}
        <div data-aos="fade-up" data-aos-delay="100">
          <BookingWizard onToast={onToast} />
        </div>
      </div>
    </section>
  );
}
