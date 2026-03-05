// src/constants/booking.js

export const TIME_SLOTS = Object.freeze([
  "09:00","09:30","10:00","10:30","11:00","11:30",
  "12:00","14:00","14:30","15:00","15:30","16:00","16:30","17:00","17:30","18:00",
]);

export const UNAVAILABLE_SLOTS = new Set(["10:00","11:30","14:00","16:30"]);

export const BOOKING_STEPS = Object.freeze(["Servicio & Profesional", "Fecha y Hora", "Tus Datos"]);

export const INITIAL_BOOKING = Object.freeze({
  service: null, professional: null, date: null, time: null,
  name: "", phone: "", email: "", notes: "",
});

export const DOW_LABELS = Object.freeze(["Dom","Lun","Mar","Mié","Jue","Vie","Sáb"]);