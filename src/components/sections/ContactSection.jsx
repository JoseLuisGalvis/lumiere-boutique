// src/components/sections/ContactSection.jsx

import { MapPin, Clock, Phone, Mail, Instagram } from "lucide-react";
import { BRAND }         from "../../constants/brand.js";
import { useContactForm } from "../../hooks/useBooking.js";
import { SectionHeader, Field, SuccessCheck } from "../ui/primitives.jsx";

const ICON_PROPS = { size: 18, strokeWidth: 1.5, color: "var(--color-gold)" };

export function ContactSection({ onToast }) {
  const { form, setField, sending, sent, isValid, handleSubmit, reset } = useContactForm(onToast);

  const CONTACT_INFO = [
    { icon: <MapPin    {...ICON_PROPS}/>, label:"Dirección",  value: BRAND.address        },
    { icon: <Clock     {...ICON_PROPS}/>, label:"Horario",    value: BRAND.hours          },
    { icon: <Phone     {...ICON_PROPS}/>, label:"WhatsApp",   value: "+54 9 11 8765-4321" },
    { icon: <Mail      {...ICON_PROPS}/>, label:"E-mail",     value: BRAND.email          },
    { icon: <Instagram {...ICON_PROPS}/>, label:"Instagram",  value: BRAND.instagram      },
  ];

  return (
    <section className="ls-section ls-contact-bg" id="contacto">
      <div className="container">

        <div className="row mb-5">
          <div className="col-lg-6" data-aos="fade-right">
            <SectionHeader label="// 05 — Contacto" title="Hablemos"
              subtitle="Respondemos en menos de 2 horas en horario de atención."/>
          </div>
        </div>

        <div className="row g-4">

          {/* Columna izquierda — WhatsApp prominente + info */}
          <div className="col-lg-5" data-aos="fade-right">

            {/* CTA WhatsApp — protagonista */}
            <a href={`${BRAND.whatsappBase}?text=Hola%20Lumière%20Studio!%20Quiero%20consultar`}
              target="_blank" rel="noreferrer"
              style={{
                display:"flex", alignItems:"center", gap:"1.25rem",
                background:"#3A4E3A", color:"#fff",
                borderRadius:"var(--radius-md)",
                padding:"1.5rem 2rem",
                textDecoration:"none",
                marginBottom:"1rem",
                boxShadow:"0 8px 32px rgba(37,211,102,0.25)",
                transition:"all var(--transition)",
              }}
              onMouseEnter={(e) => e.currentTarget.style.transform = "translateY(-2px)"}
              onMouseLeave={(e) => e.currentTarget.style.transform = "translateY(0)"}>
              <div style={{ fontSize:"2rem" }}>📱</div>
              <div>
                <div style={{ fontWeight:700, fontSize:"1rem", marginBottom:"2px" }}>
                  Escribinos por WhatsApp
                </div>
                <div style={{ fontSize:"0.82rem", opacity:0.85 }}>
                  Respuesta inmediata en horario de atención
                </div>
              </div>
            </a>

            {/* CTA Instagram */}
            <a href={`https://instagram.com/${BRAND.instagram.replace("@","")}`}
              target="_blank" rel="noreferrer"
              style={{
                display:"flex", alignItems:"center", gap:"1.25rem",
                 background:"#3A4E3A",
                color:"#fff", borderRadius:"var(--radius-md)",
                padding:"1.25rem 2rem", textDecoration:"none",
                marginBottom:"2rem",
                transition:"all var(--transition)",
              }}
              onMouseEnter={(e) => e.currentTarget.style.transform = "translateY(-2px)"}
              onMouseLeave={(e) => e.currentTarget.style.transform = "translateY(0)"}>
              <div style={{ fontSize:"1.75rem" }}>📸</div>
              <div>
                <div style={{ fontWeight:700, fontSize:"0.95rem", marginBottom:"2px" }}>
                  Seguinos en Instagram
                </div>
                <div style={{ fontSize:"0.78rem", opacity:0.85 }}>{BRAND.instagram}</div>
              </div>
            </a>

            {/* Info de contacto */}
            <div style={{
              background:"var(--color-white)",
              border:"1px solid var(--color-border)",
              borderRadius:"var(--radius-md)",
              padding:"1.5rem",
            }}>
              {CONTACT_INFO.map((item) => (
                <div key={item.label} style={{
                  display:"flex", gap:"1rem",
                  padding:"0.875rem 0",
                  borderBottom:"1px solid var(--color-border)",
                }}>
                  <div style={{ fontSize:"1.1rem", flexShrink:0, marginTop:2 }}>{item.icon}</div>
                  <div>
                    <div style={{ fontSize:"0.62rem", textTransform:"uppercase", letterSpacing:"0.12em", color:"var(--color-gold)", fontFamily:"var(--font-mono)", marginBottom:3 }}>
                      {item.label}
                    </div>
                    <div style={{ fontSize:"0.9rem", fontWeight:500, color:"var(--color-text)" }}>
                      {item.value}
                    </div>
                  </div>
                </div>
              ))}
            </div>

          </div>

          {/* Columna derecha — formulario con textura */}
          <div className="col-lg-7" data-aos="fade-left">
            <div className="ls-contact-form-card" style={{
              backgroundImage:"radial-gradient(circle at 80% 20%, rgba(201,168,76,0.04) 0%, transparent 60%)",
            }}>
              {sent ? (
                <div style={{ textAlign:"center", padding:"3rem 0" }}>
                  <SuccessCheck/>
                  <h4 style={{ fontFamily:"var(--font-display)", fontStyle:"italic", fontSize:"2.2rem", marginBottom:"0.5rem" }}>
                    ¡Mensaje recibido! 💛
                  </h4>
                  <p style={{ color:"var(--color-muted)" }}>Te contactamos en breve.</p>
                  <button className="btn-outline-ls mt-3" onClick={reset}>
                    Enviar otro mensaje
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  <h4 style={{ fontFamily:"var(--font-display)", fontStyle:"italic", fontSize:"1.8rem", marginBottom:"0.25rem" }}>
                    Formulario de Contacto
                  </h4>
                  <p style={{ fontSize:"0.85rem", color:"var(--color-muted)", marginBottom:"1.75rem" }}>
                    Preferís escribir? Dejanos tu consulta y te respondemos rápido.
                  </p>
                  <div className="row g-3">
                    <div className="col-sm-6">
                      <Field label="Nombre"   placeholder="Tu nombre"     value={form.name}    onChange={setField("name")}    required/>
                    </div>
                    <div className="col-sm-6">
                      <Field label="E-mail"   placeholder="tu@email.com"  value={form.email}   onChange={setField("email")}   required type="email"/>
                    </div>
                    <div className="col-12">
                      <Field label="Teléfono" placeholder="+54 9 11 xxxx xxxx" value={form.phone} onChange={setField("phone")}/>
                    </div>
                    <div className="col-12">
                      <Field label="Mensaje"  placeholder="¿En qué te podemos ayudar?" value={form.message} onChange={setField("message")} required multiline/>
                    </div>
                    <div className="col-12">
                      <button type="submit" className="btn-primary-ls" disabled={!isValid || sending}>
                        {sending ? "Enviando..." : "Enviar mensaje ↗"}
                      </button>
                    </div>
                  </div>
                </form>
              )}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}