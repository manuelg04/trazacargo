export default function Products() {
  return (
    <section id="producto">
      {/* Section header */}
      <div className="container sec-pad" style={{ paddingBottom: 64 }}>
        <div className="sec-head">
          <div>
            <div className="sec-num">02 — El producto</div>
            <h2 className="sec-title">Dos vistas, <em>una sola</em> operación.</h2>
          </div>
          <p className="sec-lede">
            El despachador y el conductor trabajan sobre la misma información, pero con interfaces diseñadas para sus necesidades específicas. Sin redundancia. Sin duplicar carga manual.
          </p>
        </div>
      </div>

      {/* Two product cards */}
      <div style={{
        display: "grid", gridTemplateColumns: "1fr 1fr",
        borderTop: "1px solid var(--rule)", borderBottom: "1px solid var(--rule)",
        background: "var(--paper-2)"
      }} className="products-grid">
        {/* Driver card */}
        <div style={{
          padding: 48, display: "flex", flexDirection: "column", gap: 24,
          position: "relative", minHeight: 520,
          borderRight: "1px solid var(--rule)"
        }} className="product-col">
          <div style={{
            display: "inline-flex", alignItems: "center", gap: 8,
            padding: "6px 12px", borderRadius: 99, border: "1px solid var(--ink)",
            fontSize: 11, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em",
            alignSelf: "flex-start"
          }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="6" y="2" width="12" height="20" rx="3" />
              <circle cx="12" cy="18" r="1" fill="currentColor" />
            </svg>
            Para conductores
          </div>

          <h3 style={{ fontFamily: "'Instrument Serif', serif", fontSize: 48, lineHeight: 1, letterSpacing: "-0.015em" }}>
            App <em style={{ fontStyle: "italic", color: "var(--amber-deep)" }}>simple</em>.<br />Sin pasos de más.
          </h3>

          <p style={{ fontSize: 16, color: "var(--ink-2)", lineHeight: 1.55, maxWidth: 440 }}>
            Una pantalla, dos botones. El conductor recibe el viaje en su teléfono y decide. Eso es todo. Pensada para choferes mayores y para que funcione el primer día, sin capacitación.
          </p>

          <ul style={{ display: "flex", flexDirection: "column", gap: 12, marginTop: 8, listStyle: "none" }}>
            {[
              "Notificación clara cuando llega un viaje nuevo",
              "Aceptar o rechazar con un toque",
              "El GPS del teléfono comparte la ubicación automáticamente",
              "Sin formularios, sin checklists, sin distracciones",
            ].map((item) => (
              <li key={item} style={{ display: "flex", alignItems: "flex-start", gap: 12, fontSize: 14, color: "var(--ink-2)", lineHeight: 1.5 }}>
                <span style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--amber)", marginTop: 8, flexShrink: 0, display: "inline-block" }} />
                {item}
              </li>
            ))}
          </ul>

          {/* Phone mini visual */}
          <div style={{ marginTop: "auto", paddingTop: 24 }}>
            <div style={{ width: 200, margin: "0 auto", background: "var(--ink)", borderRadius: 32, padding: 6, boxShadow: "0 20px 40px -16px rgba(26,23,20,0.3)" }}>
              <div style={{ background: "var(--paper)", borderRadius: 26, padding: "18px 14px", height: 340, display: "flex", flexDirection: "column", gap: 10, position: "relative" }}>
                <div style={{ position: "absolute", top: 8, left: "50%", transform: "translateX(-50%)", width: 46, height: 14, background: "var(--ink)", borderRadius: 99 }} />
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 10, fontWeight: 600, marginTop: 14 }}>
                  <span className="mono">09:42</span><span>•••</span>
                </div>
                <div style={{ fontSize: 11, color: "var(--ink-3)", marginTop: 4 }}>
                  Hola, <strong style={{ color: "var(--ink)", fontSize: 15, display: "block", marginTop: 1 }}>Don Ramón</strong>
                </div>
                <div style={{ background: "var(--paper-2)", border: "1px solid var(--rule-soft)", borderRadius: 12, padding: 11, marginTop: 6 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: 9, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--ink-3)", marginBottom: 8 }}>
                    <span>Nuevo viaje</span>
                    <span style={{ background: "var(--amber)", color: "var(--ink)", padding: "2px 6px", borderRadius: 99 }}>URGENTE</span>
                  </div>
                  <div style={{ fontSize: 13, fontWeight: 700, letterSpacing: "-0.01em" }}>Rosario → Mendoza</div>
                  <div className="mono" style={{ fontSize: 10, color: "var(--ink-3)", marginTop: 2 }}>920 km · Hoy 11:00</div>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginTop: "auto" }}>
                  <button style={{ padding: "11px 0", borderRadius: 10, fontSize: 12, fontWeight: 700, background: "transparent", color: "var(--ink-3)", border: "1.5px solid var(--rule-soft)", fontFamily: "inherit" }}>Rechazar</button>
                  <button style={{ padding: "11px 0", borderRadius: 10, fontSize: 12, fontWeight: 700, background: "var(--ink)", color: "var(--paper)", border: "none", fontFamily: "inherit" }}>Aceptar</button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Dispatcher card */}
        <div style={{ padding: 48, display: "flex", flexDirection: "column", gap: 24, position: "relative", minHeight: 520 }}>
          <div style={{
            display: "inline-flex", alignItems: "center", gap: 8,
            padding: "6px 12px", borderRadius: 99, border: "1px solid var(--ink)",
            fontSize: 11, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em",
            alignSelf: "flex-start"
          }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="2" y="4" width="20" height="14" rx="2" />
              <path d="M8 21h8M12 18v3" />
            </svg>
            Para despachadores
          </div>

          <h3 style={{ fontFamily: "'Instrument Serif', serif", fontSize: 48, lineHeight: 1, letterSpacing: "-0.015em" }}>
            Tablero <em style={{ fontStyle: "italic", color: "var(--amber-deep)" }}>web</em>.<br />Control completo.
          </h3>

          <p style={{ fontSize: 16, color: "var(--ink-2)", lineHeight: 1.55, maxWidth: 440 }}>
            Publicá viajes, asigná unidades, gestioná los documentos y mirá la flota en vivo. Toda la información operativa en una sola pantalla, lista para auditar.
          </p>

          <ul style={{ display: "flex", flexDirection: "column", gap: 12, marginTop: 8, listStyle: "none" }}>
            {[
              "Publicación y gestión de viajes con un click",
              "Manifiestos, cartas de porte, remitos, facturas",
              "Mapa de flota con la posición real de cada vehículo",
              "Historial completo y trazable por viaje",
            ].map((item) => (
              <li key={item} style={{ display: "flex", alignItems: "flex-start", gap: 12, fontSize: 14, color: "var(--ink-2)", lineHeight: 1.5 }}>
                <span style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--amber)", marginTop: 8, flexShrink: 0, display: "inline-block" }} />
                {item}
              </li>
            ))}
          </ul>

          {/* Dashboard mini visual */}
          <div style={{ marginTop: "auto", paddingTop: 24 }}>
            <div style={{ background: "var(--paper)", border: "1px solid var(--rule)", borderRadius: 14, overflow: "hidden", fontSize: 12 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "14px 18px", borderBottom: "1px solid var(--rule)" }}>
                <div style={{ fontWeight: 700, fontSize: 13, letterSpacing: "-0.01em" }}>Viajes — Hoy</div>
                <div style={{ display: "flex", gap: 6 }}>
                  {[["Activos · 4", true], ["Pendientes · 2", false], ["Cerrados", false]].map(([label, active]) => (
                    <span key={label as string} style={{
                      fontSize: 10, padding: "4px 8px", borderRadius: 99, fontWeight: 600,
                      background: active ? "var(--ink)" : "transparent",
                      color: active ? "var(--paper)" : "var(--ink-3)"
                    }}>{label as string}</span>
                  ))}
                </div>
              </div>
              <div style={{ display: "flex", flexDirection: "column" }}>
                {[
                  { num: "TC-04812", from: "Rosario", to: "Mendoza", truck: "AE 482 KT", status: "En ruta · 62%", statusType: "live" },
                  { num: "TC-04811", from: "Buenos Aires", to: "Bahía Blanca", truck: "PD 776 LM", status: "En ruta · 88%", statusType: "live" },
                  { num: "TC-04810", from: "Córdoba", to: "Salta", truck: "OT 219 RB", status: "Por aceptar", statusType: "pend" },
                  { num: "TC-04808", from: "Tucumán", to: "Resistencia", truck: "JV 305 QC", status: "Cerrado", statusType: "done" },
                ].map((row, i) => (
                  <div key={row.num} style={{
                    display: "grid", gridTemplateColumns: "auto 1fr auto auto",
                    gap: 12, padding: "11px 18px", alignItems: "center",
                    borderBottom: i < 3 ? "1px solid var(--rule-soft)" : "none"
                  }}>
                    <div className="mono" style={{ fontSize: 10, color: "var(--ink-3)" }}>{row.num}</div>
                    <div style={{ display: "flex", alignItems: "center", gap: 6, fontWeight: 600, fontSize: 11, letterSpacing: "-0.005em" }}>
                      {row.from}
                      <svg width="10" height="10" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5" style={{ opacity: 0.5 }}>
                        <path d="M2 6h8M7 3l3 3-3 3" />
                      </svg>
                      {row.to}
                    </div>
                    <div className="mono" style={{ fontSize: 10, color: "var(--ink-2)", background: "var(--paper-2)", padding: "2px 6px", borderRadius: 4 }}>{row.truck}</div>
                    <div style={{
                      fontSize: 10, fontWeight: 600, padding: "3px 8px", borderRadius: 99,
                      letterSpacing: "0.06em", textTransform: "uppercase",
                      background: row.statusType === "live"
                        ? "color-mix(in oklab, var(--green) 20%, transparent)"
                        : row.statusType === "pend" ? "var(--amber-soft)" : "var(--paper-2)",
                      color: row.statusType === "live"
                        ? "oklch(0.4 0.12 150)"
                        : row.statusType === "pend" ? "var(--amber-deep)" : "var(--ink-3)"
                    }}>{row.status}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 980px) {
          .products-grid { grid-template-columns: 1fr !important; }
          .product-col { border-right: none !important; border-bottom: 1px solid var(--rule); }
        }
        @media (max-width: 720px) {
          .products-grid > div { padding: 32px 20px !important; }
        }
      `}</style>
    </section>
  );
}
