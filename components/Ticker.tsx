export default function Ticker() {
  const items = [
    "Carta de porte", "Manifiesto", "Remito", "Recibo de descarga",
    "Factura", "GPS en vivo", "Historial completo", "Flota propia o tercerizada",
  ];
  const doubled = [...items, ...items];

  return (
    <div className="ticker" aria-hidden="true">
      <div className="ticker-track">
        {doubled.map((item, i) => (
          <span key={i}>{item}</span>
        ))}
      </div>
    </div>
  );
}
