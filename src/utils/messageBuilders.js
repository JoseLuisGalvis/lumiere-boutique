// src/utils/messageBuilders.js

export const buildWhatsAppMessage = ({ booking, service, professional, address, formatDate }) =>
  encodeURIComponent([
    `💛 *Reserva de Turno — Lumière Studio*`, ``,
    `💇 Servicio: ${service?.title}`,
    `👩 Profesional: ${professional?.name}`,
    `📅 Fecha: ${formatDate(booking.date)}`,
    `⏰ Horario: ${booking.time} hs`,
    `👤 Nombre: ${booking.name}`, ``,
    `Te esperamos en ${address}. ✨`,
    `¿Alguna consulta? Respondé este mensaje.`,
  ].join("\n"));

export const buildEmailHref = ({ booking, service, professional, address, businessEmail, formatDate }) => {
  const subject = encodeURIComponent("💛 Tu turno en Lumière Studio está confirmado");
  const body    = encodeURIComponent([
    `Hola ${booking.name} 💛`, ``, `Tu turno ha sido confirmado:`, ``,
    `Servicio: ${service?.title}`,
    `Profesional: ${professional?.name}`,
    `Fecha: ${formatDate(booking.date)}`,
    `Horario: ${booking.time} hs`, ``,
    `Dirección: ${address}`, ``,
    `Si necesitás reprogramar, escribinos a ${businessEmail} o por WhatsApp.`, ``,
    `¡Hasta pronto! 🌿`, `Equipo Lumière Studio`,
  ].join("\n"));
  return `mailto:${booking.email}?subject=${subject}&body=${body}`;
};

export const isStepValid = (step, booking) => {
  const validators = [
    () => Boolean(booking.service) && Boolean(booking.professional),
    () => Boolean(booking.date) && Boolean(booking.time),
    () => booking.name.trim().length > 2 && booking.phone.trim().length > 6 && booking.email.includes("@"),
  ];
  return validators[step]?.() ?? false;
};