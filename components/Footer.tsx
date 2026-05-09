"use client";

export default function Footer() {
  return (
    <footer style={{
      background: "var(--ink)",
      color: "rgba(245,241,234,0.7)",
      padding: "48px 0 32px",
      borderTop: "1px solid rgba(245,241,234,0.1)"
    }}>
      <div className="container">
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: 48 }} className="foot-grid">
          {/* Brand */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, color: "var(--paper)", fontWeight: 700, fontSize: 18, marginBottom: 14, letterSpacing: "-0.02em" }}>
              <span style={{ width: 28, height: 28, display: "inline-block" }}>
                <svg viewBox="0 0 28 28" fill="none" width="28" height="28">
                  <rect x="1" y="1" width="26" height="26" rx="7" fill="#f5f1ea" />
                  <path d="M6 18 L11 13 L15 16 L22 9" stroke="oklch(0.68 0.16 50)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                  <circle cx="22" cy="9" r="2" fill="oklch(0.68 0.16 50)" />
                  <circle cx="6" cy="18" r="1.5" fill="#1a1714" />
                </svg>
              </span>
              TrazaCargo
            </div>
            <p style={{ maxWidth: 280, fontSize: 14, lineHeight: 1.5 }}>
              Plataforma de gestión de cargas para flotas propias y tercerizadas. Cada viaje, trazado.
            </p>
          </div>

          {/* Producto */}
          <div>
            <h4 style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: "0.12em", color: "rgba(245,241,234,0.5)", fontWeight: 700, marginBottom: 14 }}>Producto</h4>
            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 8, fontSize: 14 }}>
              {[["#producto", "App del conductor"], ["#producto", "Tablero web"], ["#capacidades", "Capacidades"], ["#alcance", "Alcance"]].map(([href, label]) => (
                <li key={label}><a href={href} style={{ color: "rgba(245,241,234,0.7)", textDecoration: "none" }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "var(--paper)")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(245,241,234,0.7)")}>{label}</a></li>
              ))}
            </ul>
          </div>

          {/* Empresa */}
          <div>
            <h4 style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: "0.12em", color: "rgba(245,241,234,0.5)", fontWeight: 700, marginBottom: 14 }}>Empresa</h4>
            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 8, fontSize: 14 }}>
              {[["#", "Sobre nosotros"], ["#contacto", "Contacto"], ["#", "Términos"], ["#", "Privacidad"]].map(([href, label]) => (
                <li key={label}><a href={href} style={{ color: "rgba(245,241,234,0.7)", textDecoration: "none" }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "var(--paper)")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(245,241,234,0.7)")}>{label}</a></li>
              ))}
            </ul>
          </div>

          {/* Soporte */}
          <div>
            <h4 style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: "0.12em", color: "rgba(245,241,234,0.5)", fontWeight: 700, marginBottom: 14 }}>Soporte</h4>
            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 8, fontSize: 14 }}>
              <li><a href="#" style={{ color: "rgba(245,241,234,0.7)", textDecoration: "none" }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "var(--paper)")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(245,241,234,0.7)")}>Centro de ayuda</a></li>
              <li><a href="mailto:hola@trazacargo.com" style={{ color: "rgba(245,241,234,0.7)", textDecoration: "none" }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "var(--paper)")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(245,241,234,0.7)")}>hola@trazacargo.com</a></li>
              <li><a href="#" style={{ color: "rgba(245,241,234,0.7)", textDecoration: "none" }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "var(--paper)")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(245,241,234,0.7)")}>Estado del servicio</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom strip */}
        <div style={{
          marginTop: 48, paddingTop: 24,
          borderTop: "1px solid rgba(245,241,234,0.1)",
          display: "flex", justifyContent: "space-between", alignItems: "center",
          fontSize: 12, color: "rgba(245,241,234,0.5)"
        }} className="foot-bottom">
          <div>© 2026 TrazaCargo · Hecho con cuidado para quienes mueven cargas.</div>
          <div className="mono">v1.0 · Buenos Aires, AR</div>
        </div>
      </div>

      <style>{`
        @media (max-width: 860px) {
          .foot-grid { grid-template-columns: 1fr 1fr !important; gap: 32px !important; }
        }
        @media (max-width: 560px) {
          .foot-bottom { flex-direction: column !important; gap: 12px !important; align-items: flex-start !important; }
        }
      `}</style>
    </footer>
  );
}
