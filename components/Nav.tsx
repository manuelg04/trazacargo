"use client";

export default function Nav() {
  const handleAnchorClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith("#") && href.length > 1) {
      const el = document.querySelector(href);
      if (el) {
        e.preventDefault();
        window.scrollTo({ top: (el as HTMLElement).offsetTop - 70, behavior: "smooth" });
      }
    }
  };

  return (
    <nav style={{
      position: "sticky",
      top: 0,
      zIndex: 50,
      background: "rgba(245,241,234,0.82)",
      backdropFilter: "blur(12px)",
      borderBottom: "1px solid var(--rule)",
    }}>
      <div className="container" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "18px 32px" }}>
        <a href="#" style={{ display: "flex", alignItems: "center", gap: 10, fontWeight: 700, fontSize: 18, letterSpacing: "-0.02em", color: "var(--ink)", textDecoration: "none" }}>
          <span style={{ width: 28, height: 28, display: "inline-block" }}>
            <svg viewBox="0 0 28 28" fill="none" width="28" height="28">
              <rect x="1" y="1" width="26" height="26" rx="7" fill="#1a1714" />
              <path d="M6 18 L11 13 L15 16 L22 9" stroke="oklch(0.68 0.16 50)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
              <circle cx="22" cy="9" r="2" fill="oklch(0.68 0.16 50)" />
              <circle cx="6" cy="18" r="1.5" fill="#f5f1ea" />
            </svg>
          </span>
          TrazaCargo
        </a>

        <div style={{ display: "flex", gap: 28, fontSize: 14, color: "var(--ink-2)", fontWeight: 500 }} className="nav-links-desktop">
          {[["#producto", "Producto"], ["#capacidades", "Capacidades"], ["#para-quien", "Para quién"], ["#alcance", "Alcance"], ["#contacto", "Contacto"]].map(([href, label]) => (
            <a key={href} href={href} onClick={(e) => handleAnchorClick(e, href)} style={{ color: "var(--ink-2)", textDecoration: "none" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "var(--ink)")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "var(--ink-2)")}>
              {label}
            </a>
          ))}
        </div>

        <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
          <a href="#" className="btn btn-ghost" style={{ padding: "8px 14px", fontSize: 13 }}>Ingresar</a>
          <a href="#contacto" className="btn btn-primary" style={{ padding: "8px 14px", fontSize: 13 }}
            onClick={(e) => handleAnchorClick(e, "#contacto")}>
            Solicitar demo →
          </a>
        </div>
      </div>

      <style>{`
        @media (max-width: 860px) {
          .nav-links-desktop { display: none !important; }
        }
      `}</style>
    </nav>
  );
}
