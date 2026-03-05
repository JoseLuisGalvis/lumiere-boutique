// src/components/booking/BookingWizard.jsx
// Responsabilidad única: orquestar el flujo del wizard de reserva.
// NO contiene lógica de UI propia — delega a componentes atómicos.

import { useBooking } from "../../hooks/useBooking.js";
import { ProgressBar } from "./ProgressBar.jsx";
import { ServiceSelector } from "./ServiceSelector.jsx";
import { ProSelector } from "./ProSelector.jsx";
import { CalendarPicker } from "./CalendarPicker.jsx";
import { PersonalData } from "./PersonalData.jsx";
import { BookingSummary } from "./BookingSummary.jsx";
import { BookingSuccess } from "./BookingSuccess.jsx";

const TOTAL_STEPS = 3;

export function BookingWizard({ onToast }) {
  const bk = useBooking(onToast);

  /* ── Pantalla de éxito ── */
  if (bk.submitted) {
    return (
      <div className="ls-wizard">
        <div className="ls-wizard-body">
          <BookingSuccess
            service={bk.selectedService}
            professional={bk.selectedPro}
            formattedDate={bk.formattedDate}
            time={bk.booking.time}
            onWhatsApp={bk.handleSendWhatsApp}
            onEmail={bk.handleSendEmail}
            onReset={bk.reset}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="ls-wizard">
      <div className="ls-wizard-body">
        <ProgressBar step={bk.step} total={TOTAL_STEPS} />

        {/* ── Layout principal: 2 columnas en lg+ ── */}
        <div className="row g-4 align-items-start">
          {/* ── Columna principal ── */}
          <div className="col-12 col-lg-8">
            {bk.step === 0 && (
              <>
                <ServiceSelector
                  selected={bk.booking.service}
                  onSelect={(id) => bk.updateField("service", id)}
                />
                {bk.booking.service && (
                  <ProSelector
                    selected={bk.booking.professional}
                    onSelect={(id) => bk.updateField("professional", id)}
                  />
                )}
              </>
            )}

            {bk.step === 1 && (
              <CalendarPicker
                selectedDate={bk.booking.date}
                selectedTime={bk.booking.time}
                onDateSelect={(d) => bk.updateField("date", d)}
                onTimeSelect={(t) => bk.updateField("time", t)}
              />
            )}

            {bk.step === 2 && (
              <PersonalData booking={bk.booking} onUpdate={bk.updateField} />
            )}
          </div>

          {/* ── Resumen: sticky en desktop, colapsado en mobile/tablet ── */}
          <div className="col-12 col-lg-4">
            {/* Solo visible en lg+ como sidebar sticky */}
            <div
              className="d-none d-lg-block"
              style={{ position: "sticky", top: "90px" }}
            >
              <BookingSummary
                booking={bk.booking}
                service={bk.selectedService}
                professional={bk.selectedPro}
                formattedDate={bk.formattedDate}
              />
            </div>

            {/* En mobile/tablet: acordeón colapsable de Bootstrap */}
            <div className="d-block d-lg-none">
              <div className="accordion accordion-flush" id="summaryAccordion">
                <div
                  className="accordion-item"
                  style={{
                    border: "1px solid var(--color-border)",
                    borderRadius: "var(--radius-md)",
                    overflow: "hidden",
                  }}
                >
                  <h2 className="accordion-header">
                    <button
                      className="accordion-button collapsed"
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target="#summaryCollapse"
                      aria-expanded="false"
                      aria-controls="summaryCollapse"
                      style={{
                        background: "var(--color-surface)",
                        fontFamily: "var(--font-display)",
                        fontStyle: "italic",
                        fontSize: "1rem",
                        color: "var(--color-text)",
                        boxShadow: "none",
                      }}
                    >
                      Ver resumen de tu reserva
                    </button>
                  </h2>
                  <div
                    id="summaryCollapse"
                    className="accordion-collapse collapse"
                  >
                    <div className="accordion-body p-0">
                      <BookingSummary
                        booking={bk.booking}
                        service={bk.selectedService}
                        professional={bk.selectedPro}
                        formattedDate={bk.formattedDate}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ── Navegación ── */}
        <div
          className="d-flex justify-content-between align-items-center mt-4 pt-3"
          style={{ borderTop: "1px solid var(--color-border)" }}
        >
          <button
            className="btn-outline-ls"
            style={{ visibility: bk.step === 0 ? "hidden" : "visible" }}
            onClick={bk.goPrev}
          >
            ← Anterior
          </button>

          {bk.step === TOTAL_STEPS - 1 ? (
            <button
              className="btn-primary-ls"
              disabled={!bk.canProceed}
              onClick={bk.handleConfirm}
            >
              ✓ Confirmar Turno
            </button>
          ) : (
            <button
              className="btn-primary-ls"
              disabled={!bk.canProceed}
              onClick={bk.goNext}
            >
              Siguiente →
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
