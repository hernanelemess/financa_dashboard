const formatMoeda = (valor) =>
  valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

export default function Cards({ totalReceita, totalDespesa, saldoTotal }) {
  const cards = [
    {
      titulo: "Receita Total",
      valor: totalReceita,
      cor: "#22c55e",
      bg: "#f0fdf4",
      icone: "↑",
    },
    {
      titulo: "Despesa Total",
      valor: totalDespesa,
      cor: "#ef4444",
      bg: "#fef2f2",
      icone: "↓",
    },
    {
      titulo: "Saldo do Ano",
      valor: saldoTotal,
      cor: saldoTotal >= 0 ? "#3b82f6" : "#ef4444",
      bg: saldoTotal >= 0 ? "#eff6ff" : "#fef2f2",
      icone: "◎",
    },
  ];

  return (
    <div className="cards-grid">
      {cards.map((c) => (
        <div key={c.titulo} className="card" style={{ background: c.bg }}>
          <div className="card-header">
            <span className="card-titulo">{c.titulo}</span>
            <span className="card-icone" style={{ color: c.cor }}>
              {c.icone}
            </span>
          </div>
          <div className="card-valor" style={{ color: c.cor }}>
            {formatMoeda(c.valor)}
          </div>
        </div>
      ))}
    </div>
  );
}
