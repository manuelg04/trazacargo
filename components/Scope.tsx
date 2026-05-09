export default function Scope() {
  return (
    <section id="alcance" style={{ background: "var(--paper-2)" }}>
      <div className="container sec-pad">
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64, alignItems: "start" }} className="honest-grid">
          {/* Left */}
          <div>
            <div className="sec-num">05 — Alcance</div>
            <h2 className="sec-title">
              Qué <em>no</em> hace.<br />Todavía.
            </h2>
            <p style={{ marginTop: 24, fontSize: 16, color: "var(--ink-2)", maxWidth: 380, lineHeight: 1.55 }}>
              Preferimos ser claros desde el inicio. TrazaCargo está enfocado en la operación: viajes, documentos, ubicación, historial. Lo demás, por ahora, no.
            </p>
          </div>

          {/* Right */}
          <div>
            <div style={{ display: "flex", flexDirection: "column", borderTop: "1px solid var(--rule)" }}>
              {/* N/01 */}
              <div style={{ padding: "24px 0", borderBottom: "1px solid var(--rule)", display: "grid", gridTemplateColumns: "auto 1fr auto", gap: 20, alignItems: "start" }}>
                <div className="mono" style={{ fontSize: 11, color: "var(--ink-3)", fontWeight: 600, letterSpacing: "0.08em", paddingTop: 5 }}>N/01</div>
                <p style={{ fontFamily: "'Instrument Serif', serif", fontSize: 24, lineHeight: 1.2, letterSpacing: "-0.015em" }}>
                  No procesamos <em style={{ fontStyle: "italic", color: "var(--amber-deep)" }}>pagos</em>. Tu sistema contable sigue siendo el que ya usás.
                </p>
                <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--ink-3)", paddingTop: 8, whiteSpace: "nowrap" }}>
                  Fuera de alcance
                </div>
              </div>

              {/* N/02 */}
              <div style={{ padding: "24px 0", borderBottom: "1px solid var(--rule)", display: "grid", gridTemplateColumns: "auto 1fr auto", gap: 20, alignItems: "start" }}>
                <div className="mono" style={{ fontSize: 11, color: "var(--ink-3)", fontWeight: 600, letterSpacing: "0.08em", paddingTop: 5 }}>N/02</div>
                <p style={{ fontFamily: "'Instrument Serif', serif", fontSize: 24, lineHeight: 1.2, letterSpacing: "-0.015em" }}>
                  No emitimos documentos <em style={{ fontStyle: "italic", color: "var(--amber-deep)" }}>oficiales</em> ante el Ministerio de Transporte.
                </p>
                <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--ink-3)", paddingTop: 8, whiteSpace: "nowrap" }}>
                  Fuera de alcance
                </div>
              </div>

              {/* Closing note */}
              <div style={{ padding: "24px 0", display: "grid", gridTemplateColumns: "auto 1fr", gap: 20, alignItems: "start" }}>
                <div className="mono" style={{ fontSize: 11, color: "var(--ink-3)", fontWeight: 600, letterSpacing: "0.08em", paddingTop: 5 }}>+</div>
                <p style={{ fontFamily: "'Instrument Serif', serif", fontSize: 18, lineHeight: 1.2, letterSpacing: "-0.015em", color: "var(--ink-3)" }}>
                  Si lo necesitás más adelante, lo conversamos. Estamos atentos a lo que la operación realmente pide.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 860px) {
          .honest-grid { grid-template-columns: 1fr !important; gap: 32px !important; }
        }
      `}</style>
    </section>
  );
}
