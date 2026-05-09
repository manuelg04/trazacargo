"use client";

import { useState } from "react";

export default function CTA() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contacto" style={{ background: "var(--ink)", color: "var(--paper)", borderBottom: "none" }}>
      <div className="container sec-pad">
        <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr", gap: 64, alignItems: "end" }} className="cta-grid">
          {/* Left */}
          <div>
            <div className="sec-num" style={{ color: "rgba(245,241,234,0.6)" }}>06 — Hablemos</div>
            <h2 style={{
              fontFamily: "'Instrument Serif', serif",
              fontSize: "clamp(48px, 7vw, 96px)",
              lineHeight: 0.95,
              letterSpacing: "-0.025em",
              fontWeight: 400,
              marginTop: 16,
              marginBottom: 16,
            }}>
              ¿Listo para <em style={{ fontStyle: "italic", color: "var(--amber)" }}>trazar</em> cada viaje?
            </h2>
            <p style={{ color: "rgba(245,241,234,0.7)", fontSize: 18, maxWidth: 480, lineHeight: 1.5 }}>
              Agendá una demo de 20 minutos. Te mostramos la app del conductor y el tablero del despachador con datos reales de tu operación.
            </p>
          </div>

          {/* Right — form */}
          <div>
            {!submitted ? (
              <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                {[
                  { label: "Empresa", name: "empresa", type: "text", placeholder: "Nombre de tu empresa", required: true },
                  { label: "Email de trabajo", name: "email", type: "email", placeholder: "vos@empresa.com", required: true },
                  { label: "Cantidad de unidades", name: "flota", type: "text", placeholder: "ej. 18 camiones · propios + tercerizados", required: false },
                ].map(({ label, name, type, placeholder, required }) => (
                  <div key={name} style={{ display: "flex", flexDirection: "column" }}>
                    <label style={{
                      display: "block", fontSize: 11, textTransform: "uppercase",
                      letterSpacing: "0.12em", fontWeight: 700,
                      color: "rgba(245,241,234,0.5)", marginBottom: 6
                    }}>
                      {label}
                    </label>
                    <input
                      type={type}
                      name={name}
                      placeholder={placeholder}
                      required={required}
                      style={{
                        flex: 1, background: "transparent", border: "none",
                        borderBottom: "1px solid rgba(245,241,234,0.25)",
                        padding: "14px 0", color: "var(--paper)",
                        fontFamily: "'Manrope', system-ui, sans-serif",
                        fontSize: 16, outline: "none",
                        transition: "border-color 0.15s"
                      }}
                      onFocus={(e) => (e.currentTarget.style.borderBottomColor = "var(--amber)")}
                      onBlur={(e) => (e.currentTarget.style.borderBottomColor = "rgba(245,241,234,0.25)")}
                    />
                  </div>
                ))}

                <div style={{ marginTop: 8 }}>
                  <button type="submit" style={{
                    padding: "14px 24px", background: "var(--amber)", color: "var(--ink)",
                    borderRadius: 999, fontWeight: 600, fontSize: 14, letterSpacing: "-0.005em",
                    border: "none", cursor: "pointer", fontFamily: "inherit",
                    transition: "all 0.15s"
                  }}
                    onMouseEnter={(e) => (e.currentTarget.style.background = "var(--paper)")}
                    onMouseLeave={(e) => (e.currentTarget.style.background = "var(--amber)")}>
                    Solicitar demo →
                  </button>
                </div>
              </form>
            ) : (
              <div style={{
                padding: 20, border: "1px solid var(--amber)", borderRadius: 14,
                background: "color-mix(in oklab, var(--amber) 12%, transparent)",
                color: "var(--paper)", display: "flex", alignItems: "center", gap: 12
              }}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M5 12l5 5L20 7" stroke="oklch(0.68 0.16 50)" />
                </svg>
                <div>
                  <div style={{ fontWeight: 700, color: "var(--paper)" }}>¡Recibido!</div>
                  <div style={{ fontSize: 13, color: "rgba(245,241,234,0.6)" }}>
                    Te escribimos en menos de 24 hs hábiles para coordinar la demo.
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 860px) {
          .cta-grid { grid-template-columns: 1fr !important; gap: 32px !important; }
        }
      `}</style>
    </section>
  );
}
