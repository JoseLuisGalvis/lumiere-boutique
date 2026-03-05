// src/components/booking/CalendarPicker.jsx
// Responsabilidad única: calendario de fechas y selector de horarios

import {
  TIME_SLOTS,
  UNAVAILABLE_SLOTS,
  DOW_LABELS,
} from "../../constants/booking.js";
import {
  generateCalendarDays,
  isDayDisabled,
  formatDateES,
} from "../../utils/dateUtils.js";

export function CalendarPicker({
  selectedDate,
  selectedTime,
  onDateSelect,
  onTimeSelect,
}) {
  const { days, today } = generateCalendarDays();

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
        Elegí tu fecha y horario
      </div>
      <p className="ls-step-sub">Mar–Sáb · 9:00 a 19:00 hs</p>

      {/* Calendario — responsive nativo por grid 7 cols */}
      <div className="ls-date-grid mb-4">
        {DOW_LABELS.map((d) => (
          <div key={d} className="ls-day-header">
            {d}
          </div>
        ))}
        {days.map((day, i) => {
          if (!day) return <div key={`p${i}`} />;
          const disabled = isDayDisabled(day, today);
          const isSelected =
            selectedDate?.toDateString() === day.toDateString();
          return (
            <button
              key={day.toDateString()}
              className={`ls-date-cell${isSelected ? " selected" : ""}`}
              disabled={disabled}
              onClick={() => {
                onDateSelect(day);
                onTimeSelect(null);
              }}
              aria-pressed={isSelected}
            >
              {day.getDate()}
            </button>
          );
        })}
      </div>

      {/* Horarios — aparecen sólo si hay fecha seleccionada */}
      {selectedDate && (
        <div data-aos="fade-up" data-aos-delay="80">
          <div
            style={{
              fontSize: "0.75rem",
              color: "var(--color-gold)",
              fontFamily: "var(--font-mono)",
              textTransform: "uppercase",
              letterSpacing: "0.1em",
              marginBottom: "0.75rem",
            }}
          >
            {formatDateES(selectedDate)}
          </div>

          {/* Grilla de horarios: más columnas en pantallas grandes */}
          <div className="row g-2">
            {TIME_SLOTS.map((slot) => {
              const unavail = UNAVAILABLE_SLOTS.has(slot);
              return (
                <div key={slot} className="col-4 col-sm-3 col-md-2">
                  <button
                    className={`ls-time-slot w-100${unavail ? " unavailable" : ""}${selectedTime === slot ? " selected" : ""}`}
                    disabled={unavail}
                    onClick={() => onTimeSelect(slot)}
                    aria-pressed={selectedTime === slot}
                  >
                    {slot}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
