"use client";

export default function Hero() {
  return (
    <section style={{ position: "relative", padding: "64px 0 32px", borderBottom: "1px solid var(--rule)" }}>
      <div className="container">
        <div style={{ display: "grid", gridTemplateColumns: "1.1fr 0.9fr", gap: 64, alignItems: "end" }} className="hero-grid">
          {/* Left column */}
          <div>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 10, fontSize: 12, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.12em", color: "var(--ink-2)", paddingBottom: 24 }}>
              <span style={{
                width: 6, height: 6, borderRadius: "50%", background: "var(--amber)",
                boxShadow: "0 0 0 4px color-mix(in oklab, var(--amber) 25%, transparent)",
                animation: "pulse 2s infinite", display: "inline-block"
              }} />
              Plataforma de gestión de cargas
            </div>

            <h1 style={{
              fontFamily: "'Instrument Serif', serif",
              fontWeight: 400,
              fontSize: "clamp(48px, 7.5vw, 108px)",
              lineHeight: 0.95,
              letterSpacing: "-0.025em",
              color: "var(--ink)",
              marginBottom: 32,
            }}>
              Cada viaje,<br />
              <em style={{ fontStyle: "italic", color: "var(--amber-deep)" }}>trazado</em> de punta<br />
              a punta.
            </h1>

            <p style={{ fontSize: 19, lineHeight: 1.5, color: "var(--ink-2)", maxWidth: 540, marginBottom: 32, fontWeight: 400 }}>
              TrazaCargo conecta despacho y conductor en una sola operación. El despachador publica, gestiona documentos y monitorea cada camión en tiempo real. El conductor solo acepta o rechaza el viaje. Sin pasos de más.
            </p>

            <div style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center" }}>
              <a href="#contacto" className="btn btn-primary">
                Solicitar demo <span className="arrow">→</span>
              </a>
              <a href="#producto" className="btn btn-ghost">Ver cómo funciona</a>
            </div>

            <div style={{
              marginTop: 48, paddingTop: 24,
              borderTop: "1px dashed var(--rule-soft)",
              display: "flex", gap: 32, flexWrap: "wrap",
              fontSize: 13, color: "var(--ink-3)"
            }}>
              <div><strong style={{ color: "var(--ink)", fontWeight: 600 }}>App + Web</strong> · una sola operación</div>
              <div><strong style={{ color: "var(--ink)", fontWeight: 600 }}>GPS en vivo</strong> · sin hardware extra</div>
              <div><strong style={{ color: "var(--ink)", fontWeight: 600 }}>Pensado</strong> para conductores mayores</div>
            </div>
          </div>

          {/* Right column — visual composition */}
          <div style={{ position: "relative", height: 560 }} className="hero-visual">
            {/* Live route card */}
            <div style={{
              position: "absolute", top: 0, left: 0, right: 0,
              background: "var(--ink)", color: "var(--paper)",
              borderRadius: 18, padding: 24, overflow: "hidden"
            }}>
              {/* Header */}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20 }}>
                <div>
                  <div style={{ fontSize: 11, color: "rgba(245,241,234,0.55)", letterSpacing: "0.1em", textTransform: "uppercase" }}>Viaje activo</div>
                  <div className="mono" style={{ color: "var(--paper)", marginTop: 2, fontSize: 14 }}>TC-2026-04812</div>
                </div>
                <div style={{
                  display: "inline-flex", alignItems: "center", gap: 6,
                  fontSize: 11, fontWeight: 600, padding: "5px 10px", borderRadius: 999,
                  background: "color-mix(in oklab, var(--green) 25%, transparent)",
                  color: "#a7e7c2", letterSpacing: "0.06em", textTransform: "uppercase"
                }}>
                  <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#86efac", boxShadow: "0 0 8px #86efac" }} />
                  En ruta
                </div>
              </div>

              {/* Route track */}
              <div style={{ display: "grid", gridTemplateColumns: "auto 1fr auto", alignItems: "center", gap: 16, marginBottom: 6 }}>
                <div style={{ width: 14, height: 14, borderRadius: "50%", background: "var(--paper)", display: "grid", placeItems: "center" }}>
                  <div style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--ink)" }} />
                </div>
                <div style={{ position: "relative", height: 24, display: "flex", alignItems: "center" }}>
                  <div style={{
                    position: "absolute", left: 0, right: 0, top: "50%", height: 1,
                    background: "repeating-linear-gradient(90deg, rgba(245,241,234,0.35) 0 6px, transparent 6px 12px)"
                  }} />
                  <div style={{
                    position: "absolute", left: 0, top: "50%", width: "62%", height: 1,
                    background: "var(--amber)", transform: "translateY(-50%)"
                  }} />
                  <div style={{
                    position: "absolute", left: "62%", top: "50%",
                    transform: "translate(-50%, -50%)",
                    width: 28, height: 28,
                    background: "var(--amber)", borderRadius: "50%",
                    display: "grid", placeItems: "center", color: "var(--ink)",
                    boxShadow: "0 0 0 4px var(--ink), 0 0 0 5px var(--amber)",
                    animation: "advance 6s ease-in-out infinite"
                  }}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                      <path d="M2 17V7h11v3h4l4 4v3h-2a2 2 0 0 1-4 0H8a2 2 0 0 1-4 0H2Z" fill="currentColor" />
                    </svg>
                  </div>
                </div>
                <div style={{ width: 14, height: 14, borderRadius: "50%", background: "transparent", border: "1.5px solid var(--paper)" }} />
              </div>

              {/* City labels */}
              <div style={{ display: "grid", gridTemplateColumns: "auto 1fr auto", gap: 16, marginTop: 0 }}>
                <div>
                  <div style={{ fontSize: 18, fontWeight: 600, letterSpacing: "-0.01em" }}>Rosario</div>
                  <div style={{ fontSize: 11, color: "rgba(245,241,234,0.5)", textTransform: "uppercase", letterSpacing: "0.08em" }}>Santa Fe · 06:14</div>
                </div>
                <div />
                <div style={{ textAlign: "right" }}>
                  <div style={{ fontSize: 18, fontWeight: 600, letterSpacing: "-0.01em" }}>Mendoza</div>
                  <div style={{ fontSize: 11, color: "rgba(245,241,234,0.5)", textTransform: "uppercase", letterSpacing: "0.08em", textAlign: "right" }}>Mendoza · ETA 19:40</div>
                </div>
              </div>

              {/* Stats */}
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", marginTop: 24, paddingTop: 20, borderTop: "1px solid rgba(245,241,234,0.1)" }}>
                {[
                  { label: "Distancia", val: "920", unit: "km" },
                  { label: "Avance", val: "62", unit: "%" },
                  { label: "Patente", val: "AE 482 KT", unit: "", small: true },
                  { label: "Carga", val: "28", unit: "tn" },
                ].map((s, i) => (
                  <div key={i} style={{
                    paddingRight: 12,
                    paddingLeft: i > 0 ? 16 : 0,
                    borderRight: i < 3 ? "1px solid rgba(245,241,234,0.1)" : "none"
                  }}>
                    <div style={{ fontSize: 10, color: "rgba(245,241,234,0.5)", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 4 }}>{s.label}</div>
                    <div className="mono" style={{ fontSize: s.small ? 14 : 18, fontWeight: 600, letterSpacing: "-0.01em" }}>
                      {s.val}
                      {s.unit && <span style={{ fontSize: 11, color: "rgba(245,241,234,0.5)", fontWeight: 400, marginLeft: 2 }}>{s.unit}</span>}
                    </div>
                  </div>
                ))}
              </div>

              {/* Coordinates */}
              <div className="mono" style={{ marginTop: 16, display: "flex", alignItems: "center", gap: 10, fontSize: 11, color: "rgba(245,241,234,0.55)" }}>
                <span style={{ display: "inline-flex", alignItems: "center", gap: 5, color: "#86efac" }}>
                  <span style={{ width: 4, height: 4, borderRadius: "50%", background: "#86efac", animation: "blink 1.4s infinite", display: "inline-block" }} />
                  EN VIVO
                </span>
                <span>−33.41° / −65.32° · 84 km/h</span>
              </div>
            </div>

            {/* Driver phone mock */}
            <div aria-hidden="true" style={{
              position: "absolute", bottom: 0, right: -12,
              width: 248, height: 480,
              background: "var(--ink)", borderRadius: 38, padding: 8,
              boxShadow: "0 30px 60px -20px rgba(26,23,20,0.35), 0 10px 24px -8px rgba(26,23,20,0.2)",
              transform: "rotate(4deg)"
            }} className="hero-phone">
              <div style={{ position: "relative", width: "100%", height: "100%", background: "var(--paper)", borderRadius: 30, overflow: "hidden", display: "flex", flexDirection: "column" }}>
                {/* Notch */}
                <div style={{ position: "absolute", top: 18, left: "50%", transform: "translateX(-50%)", width: 60, height: 18, background: "var(--ink)", borderRadius: 99, zIndex: 2 }} />

                {/* Status bar */}
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "14px 26px 6px", fontSize: 11, fontWeight: 600 }}>
                  <span className="mono">09:42</span>
                  <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
                    <span>•••</span><span>▌</span>
                  </div>
                </div>

                {/* Content */}
                <div style={{ flex: 1, padding: "12px 18px 18px", display: "flex", flexDirection: "column", gap: 10 }}>
                  <div style={{ fontSize: 12, color: "var(--ink-3)", marginTop: 6 }}>
                    Hola,
                    <strong style={{ color: "var(--ink)", fontWeight: 700, fontSize: 18, display: "block", marginTop: 2, letterSpacing: "-0.01em" }}>Don Ramón</strong>
                  </div>

                  {/* Trip card */}
                  <div style={{ background: "var(--paper-2)", borderRadius: 14, padding: 14, border: "1px solid var(--rule-soft)" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", fontSize: 10, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--ink-3)", marginBottom: 10 }}>
                      <span>Nuevo viaje</span>
                      <span style={{ padding: "3px 8px", borderRadius: 99, background: "var(--amber)", color: "var(--ink)", letterSpacing: "0.06em" }}>URGENTE</span>
                    </div>

                    <div style={{ display: "flex", flexDirection: "column", gap: 6, marginBottom: 10 }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13, fontWeight: 600 }}>
                        <div style={{ width: 8, height: 8, borderRadius: "50%", background: "var(--ink)", flexShrink: 0 }} />
                        <span style={{ flex: 1, letterSpacing: "-0.005em" }}>Rosario</span>
                        <span className="mono" style={{ fontSize: 10, color: "var(--ink-3)", fontWeight: 500 }}>0 km</span>
                      </div>
                      <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13, fontWeight: 600 }}>
                        <div style={{ width: 8, height: 8, borderRadius: "50%", background: "transparent", border: "1.5px solid var(--ink)", flexShrink: 0 }} />
                        <span style={{ flex: 1, letterSpacing: "-0.005em" }}>Mendoza</span>
                        <span className="mono" style={{ fontSize: 10, color: "var(--ink-3)", fontWeight: 500 }}>920 km</span>
                      </div>
                    </div>

                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px 12px", paddingTop: 10, borderTop: "1px dashed var(--rule-soft)" }}>
                      {[["Salida", "Hoy · 11:00"], ["Carga", "28 tn · seca"]].map(([lab, val]) => (
                        <div key={lab}>
                          <div style={{ fontSize: 9, color: "var(--ink-3)", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 1 }}>{lab}</div>
                          <div style={{ fontSize: 12, fontWeight: 600 }}>{val}</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Action buttons */}
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginTop: "auto" }}>
                    <button style={{ padding: "14px 0", borderRadius: 12, fontSize: 14, fontWeight: 700, letterSpacing: "-0.005em", textAlign: "center", background: "transparent", color: "var(--ink-2)", border: "1.5px solid var(--rule-soft)" }}>Rechazar</button>
                    <button style={{ padding: "14px 0", borderRadius: 12, fontSize: 14, fontWeight: 700, letterSpacing: "-0.005em", textAlign: "center", background: "var(--ink)", color: "var(--paper)", border: "none" }}>Aceptar</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 1080px) {
          .hero-grid { grid-template-columns: 1fr !important; gap: 48px !important; }
          .hero-visual { height: 520px !important; }
          .hero-phone { right: 8px !important; transform: rotate(3deg) scale(0.92) !important; transform-origin: bottom right; }
        }
        @media (max-width: 560px) {
          .hero-phone { display: none !important; }
          .hero-visual { height: 360px !important; }
        }
      `}</style>
    </section>
  );
}
