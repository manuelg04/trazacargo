export default function Audience() {
  return (
    <section id="para-quien">
      <div className="container sec-pad">
        <div className="sec-head">
          <div>
            <div className="sec-num">04 — Para quién</div>
            <h2 className="sec-title">Flota propia o <em>tercerizada</em>.</h2>
          </div>
          <p className="sec-lede">
            TrazaCargo no asume un único modelo de operación. Sirve para empresas que tienen sus propios camiones, para las que contratan transportistas, y para las que combinan ambas formas según la temporada.
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }} className="aud-grid">
          {/* Modelo A — Flota propia */}
          <div style={{
            border: "1px solid var(--rule)", borderRadius: 18, padding: 36,
            display: "flex", flexDirection: "column", gap: 18, minHeight: 340
          }}>
            <div style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: "0.12em", fontWeight: 700, color: "var(--ink-3)" }}>
              Modelo A · Flota propia
            </div>
            <h3 style={{ fontFamily: "'Instrument Serif', serif", fontSize: 42, lineHeight: 1.05, letterSpacing: "-0.02em" }}>
              Camiones <em style={{ fontStyle: "italic", color: "var(--amber-deep)" }}>propios</em>, conductores en planilla.
            </h3>
            <p style={{ fontSize: 15, color: "var(--ink-2)", lineHeight: 1.55, maxWidth: 440 }}>
              Empresas con flota interna que necesitan tener visibilidad real de cada unidad sin invertir en hardware GPS. Asignás viajes a tus choferes y todo queda asociado a la unidad.
            </p>
            <div style={{
              marginTop: "auto",
              display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18,
              paddingTop: 18, borderTop: "1px solid var(--rule-soft)"
            }}>
              {[["Ideal para", "5 — 80 unidades"], ["Setup", "App + tablero · 1 día"]].map(([lab, val]) => (
                <div key={lab}>
                  <div style={{ fontSize: 10, textTransform: "uppercase", letterSpacing: "0.12em", color: "var(--ink-3)", fontWeight: 600, marginBottom: 4 }}>{lab}</div>
                  <div style={{ fontSize: 14, fontWeight: 600, letterSpacing: "-0.005em" }}>{val}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Modelo B — Tercerizada */}
          <div style={{
            border: "1px solid var(--ink)", borderRadius: 18, padding: 36,
            background: "var(--ink)", color: "var(--paper)",
            display: "flex", flexDirection: "column", gap: 18, minHeight: 340
          }}>
            <div style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: "0.12em", fontWeight: 700, color: "rgba(245,241,234,0.6)" }}>
              Modelo B · Tercerizada
            </div>
            <h3 style={{ fontFamily: "'Instrument Serif', serif", fontSize: 42, lineHeight: 1.05, letterSpacing: "-0.02em" }}>
              Choferes <em style={{ fontStyle: "italic", color: "var(--amber)" }}>contratados</em>, viaje por viaje.
            </h3>
            <p style={{ fontSize: 15, color: "rgba(245,241,234,0.75)", lineHeight: 1.55, maxWidth: 440 }}>
              Empresas que coordinan transportistas externos. Publicás el viaje, el chofer acepta desde su teléfono y la operación queda registrada igual que si la unidad fuera propia.
            </p>
            <div style={{
              marginTop: "auto",
              display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18,
              paddingTop: 18, borderTop: "1px solid rgba(245,241,234,0.15)"
            }}>
              {[["Ideal para", "Operadores logísticos"], ["Onboarding chofer", "Bajar app · 2 minutos"]].map(([lab, val]) => (
                <div key={lab}>
                  <div style={{ fontSize: 10, textTransform: "uppercase", letterSpacing: "0.12em", color: "rgba(245,241,234,0.5)", fontWeight: 600, marginBottom: 4 }}>{lab}</div>
                  <div style={{ fontSize: 14, fontWeight: 600, letterSpacing: "-0.005em" }}>{val}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 860px) {
          .aud-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
