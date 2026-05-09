export default function Capabilities() {
  return (
    <section id="capacidades">
      <div className="container sec-pad">
        <div className="sec-head">
          <div>
            <div className="sec-num">03 — Capacidades</div>
            <h2 className="sec-title">Lo que <em>sí</em> hace.</h2>
          </div>
          <p className="sec-lede">
            Documentos, ubicación en tiempo real, historial trazable, modo flota propia o tercerizada. Cinco capacidades que cubren la operación diaria sin agregar complejidad.
          </p>
        </div>

        <div className="caps-grid">
          {/* C1 — Documentación */}
          <div className="cap cap-1">
            <div className="cap-label">Documentación</div>
            <h3 className="cap-title-serif">Toda la <em>papelería</em> del viaje, en su lugar.</h3>
            <p className="cap-desc">
              Cargá y consultá los documentos clave de cada viaje. Quedan vinculados al viaje y a la unidad para que cualquiera del equipo pueda encontrarlos sin pedir capturas por chat.
            </p>
            <div style={{ marginTop: "auto", paddingTop: 16, display: "flex", flexWrap: "wrap", gap: 8 }}>
              {[
                { label: "Carta de porte", amber: true },
                { label: "Manifiesto", amber: false },
                { label: "Remito", amber: false },
                { label: "Recibo de descarga", amber: false },
                { label: "Factura", amber: false },
              ].map(({ label, amber }) => (
                <div key={label} style={{
                  display: "inline-flex", alignItems: "center", gap: 8,
                  padding: "8px 12px", border: "1px solid var(--rule-soft)", borderRadius: 8,
                  fontSize: 12, fontWeight: 600, letterSpacing: "-0.005em",
                  background: amber ? "var(--amber-soft)" : "var(--paper-2)",
                  borderColor: amber ? "color-mix(in oklab, var(--amber) 40%, transparent)" : "var(--rule-soft)"
                }}>
                  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4">
                    <rect x="3" y="2" width="10" height="12" rx="1" />
                    <path d="M5 6h6M5 9h6M5 12h4" />
                  </svg>
                  {label}
                </div>
              ))}
            </div>
          </div>

          {/* C2 — GPS */}
          <div className="cap cap-2">
            <div style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: "0.12em", fontWeight: 700, color: "rgba(245,241,234,0.55)" }}>GPS · Tiempo real</div>
            <h3 style={{ fontSize: 24, fontWeight: 600, letterSpacing: "-0.015em", lineHeight: 1.15 }}>Cada camión, en el mapa. Sin hardware extra.</h3>
            <p style={{ fontSize: 14, color: "rgba(245,241,234,0.7)", lineHeight: 1.5 }}>
              Usamos el GPS del teléfono del conductor. El despachador ve la posición de la flota, en vivo, sin instalar dispositivos ni pagar por trackers.
            </p>
            <div style={{ marginTop: "auto", paddingTop: 16 }}>
              <div style={{ position: "relative", height: 120, borderRadius: 10, overflow: "hidden", border: "1px solid rgba(245,241,234,0.08)", background: "linear-gradient(135deg, #2a2520, #1a1714)" }}>
                <div style={{
                  position: "absolute", inset: 0,
                  backgroundImage: "linear-gradient(rgba(245,241,234,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(245,241,234,0.05) 1px, transparent 1px)",
                  backgroundSize: "24px 24px"
                }} />
                <svg style={{ position: "absolute", inset: 0 }} viewBox="0 0 100 100" preserveAspectRatio="none">
                  <path d="M18,18 Q40,40 48,55 T86,80" fill="none" stroke="oklch(0.68 0.16 50)" strokeWidth="0.6" strokeDasharray="2 2" opacity="0.9" />
                  <path d="M18,18 Q40,40 48,55" fill="none" stroke="oklch(0.68 0.16 50)" strokeWidth="0.8" />
                </svg>
                <div style={{ position: "absolute", top: 24, left: "18%", width: 10, height: 10, borderRadius: "50%", background: "var(--paper)" }} />
                <div style={{ position: "absolute", bottom: 24, right: "14%", width: 10, height: 10, borderRadius: "50%", background: "transparent", border: "1.5px solid var(--paper)" }} />
                <div style={{
                  position: "absolute", width: 14, height: 14, borderRadius: "50%", background: "var(--amber)",
                  boxShadow: "0 0 0 4px color-mix(in oklab,var(--amber) 30%, transparent), 0 0 0 8px color-mix(in oklab,var(--amber) 12%, transparent)",
                  top: "55%", left: "48%", transform: "translate(-50%,-50%)"
                }} />
                <div className="mono" style={{ position: "absolute", bottom: 10, left: 12, fontSize: 10, color: "rgba(245,241,234,0.7)", letterSpacing: "0.05em" }}>
                  −33.41°S · −65.32°O · 84 km/h
                </div>
              </div>
            </div>
          </div>

          {/* C3 — Historial */}
          <div className="cap cap-3">
            <div className="cap-label">Historial</div>
            <h3 style={{ fontSize: 24, fontWeight: 600, letterSpacing: "-0.015em", lineHeight: 1.15 }}>Trazabilidad completa.</h3>
            <p className="cap-desc">Cada cambio de estado queda registrado. Auditás un viaje meses después como si lo estuvieras viendo en vivo.</p>
            <div style={{ display: "flex", flexDirection: "column", marginTop: "auto" }}>
              {[
                { t: "19:40", ev: "Descarga firmada", dot: "ring" },
                { t: "19:12", ev: "Llegada a destino", dot: "ink" },
                { t: "11:00", ev: "Salida — Rosario", dot: "amber" },
                { t: "09:42", ev: "Aceptado por chofer", dot: "ink" },
                { t: "09:38", ev: "Asignado al conductor", dot: "ink" },
                { t: "09:30", ev: "Viaje publicado", dot: "ink" },
              ].map((row, i) => (
                <div key={row.t} style={{
                  display: "grid", gridTemplateColumns: "auto 1fr auto",
                  gap: 10, padding: "8px 0",
                  borderBottom: i < 5 ? "1px dashed var(--rule-soft)" : "none",
                  alignItems: "center", fontSize: 12
                }}>
                  <div className="mono" style={{ color: "var(--ink-3)", fontSize: 10, width: 48 }}>{row.t}</div>
                  <div style={{ fontWeight: 600, letterSpacing: "-0.005em" }}>{row.ev}</div>
                  <div style={{
                    width: 8, height: 8, borderRadius: "50%", justifySelf: "end",
                    background: row.dot === "amber" ? "var(--amber)" : row.dot === "ring" ? "transparent" : "var(--ink)",
                    border: row.dot === "ring" ? "1.5px solid var(--ink)" : "none"
                  }} />
                </div>
              ))}
            </div>
          </div>

          {/* C4 — Fleet mode */}
          <div className="cap cap-4">
            <div style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: "0.12em", fontWeight: 700, color: "var(--ink)" }}>Modelo de flota</div>
            <h3 style={{ fontSize: 24, fontWeight: 600, letterSpacing: "-0.015em", lineHeight: 1.15 }}>Tu flota o tercerizada. Las dos.</h3>
            <p style={{ fontSize: 14, color: "var(--ink-2)", lineHeight: 1.5 }}>
              Funciona igual de bien si los camiones son propios, si subcontratás transportistas, o si combinás ambos modelos.
            </p>
            <div style={{ display: "flex", alignItems: "center", gap: 14, marginTop: "auto" }}>
              {[["Propios", "12"], ["Tercerizados", "7"]].map(([lab, val]) => (
                <div key={lab} style={{
                  flex: 1, background: "var(--paper)", borderRadius: 10, padding: 12,
                  border: "1px solid color-mix(in oklab,var(--ink) 12%, transparent)"
                }}>
                  <div style={{ fontSize: 10, textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--ink-2)", fontWeight: 600, marginBottom: 4 }}>{lab}</div>
                  <div className="mono" style={{ fontSize: 18, marginTop: 4, fontWeight: 700 }}>{val}</div>
                </div>
              ))}
            </div>
          </div>

          {/* C5 — Simplicity */}
          <div className="cap cap-5">
            <div className="cap-label">Diseño · Conductor</div>
            <h3 style={{ fontSize: 24, fontWeight: 600, letterSpacing: "-0.015em", lineHeight: 1.15 }}>Pensada para choferes mayores.</h3>
            <p className="cap-desc">Tipografía grande, contraste alto, un solo flujo. Sin lo que sobra.</p>
            <div style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: "auto", fontSize: 13 }}>
              {[
                { ok: true, text: "Botones grandes y bien separados" },
                { ok: true, text: "Texto legible sin entrecerrar los ojos" },
                { ok: false, text: "Formularios largos" },
                { ok: false, text: "Menús de cinco niveles" },
              ].map(({ ok, text }) => (
                <div key={text} style={{
                  display: "flex", alignItems: "center", gap: 10,
                  color: ok ? "var(--ink)" : "var(--ink-3)",
                  textDecoration: ok ? "none" : "line-through"
                }}>
                  <div style={{
                    width: 18, height: 18, borderRadius: "50%",
                    background: ok ? "var(--ink)" : "var(--paper-2)",
                    color: ok ? "var(--paper)" : "var(--ink-3)",
                    display: "grid", placeItems: "center", fontSize: 11, flexShrink: 0
                  }}>
                    {ok ? "✓" : "✕"}
                  </div>
                  {text}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .caps-grid {
          display: grid;
          grid-template-columns: repeat(12, 1fr);
          gap: 20px;
        }
        .cap {
          border: 1px solid var(--rule);
          border-radius: 18px;
          padding: 28px;
          background: var(--paper);
          display: flex;
          flex-direction: column;
          gap: 14px;
          min-height: 280px;
          position: relative;
          overflow: hidden;
          transition: all 0.2s ease;
        }
        .cap:hover { border-color: var(--ink); transform: translateY(-2px); }
        .cap-1 { grid-column: span 7; }
        .cap-2 { grid-column: span 5; background: var(--ink); color: var(--paper); border-color: var(--ink); }
        .cap-2:hover { border-color: var(--ink); }
        .cap-3 { grid-column: span 4; }
        .cap-4 { grid-column: span 4; background: var(--amber); border-color: var(--amber); }
        .cap-4:hover { border-color: var(--amber); }
        .cap-5 { grid-column: span 4; }
        .cap-label { font-size: 11px; text-transform: uppercase; letter-spacing: 0.12em; font-weight: 700; color: var(--ink-3); }
        .cap-title-serif {
          font-family: 'Instrument Serif', serif;
          font-weight: 400;
          font-size: 36px;
          letter-spacing: -0.02em;
          line-height: 1.05;
        }
        .cap-title-serif em { font-style: italic; color: var(--amber-deep); }
        .cap-desc { font-size: 14px; color: var(--ink-2); line-height: 1.5; }
        @media (max-width: 980px) {
          .caps-grid { grid-template-columns: repeat(6, 1fr); }
          .cap-1, .cap-2 { grid-column: span 6; }
          .cap-3, .cap-4, .cap-5 { grid-column: span 6; }
        }
        @media (max-width: 560px) {
          .caps-grid { grid-template-columns: 1fr; }
          .cap-1, .cap-2, .cap-3, .cap-4, .cap-5 { grid-column: span 1; }
        }
      `}</style>
    </section>
  );
}
