const formatMoeda = (v) =>
  v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

export default function Transacoes({ transacoes, onRemover }) {
  const recentes = [...transacoes].reverse().slice(0, 20);

  return (
    <div className="formulario-card">
      <h2 className="grafico-titulo">Transações</h2>
      <p className="grafico-subtitulo">{transacoes.length} registros no total</p>

      {recentes.length === 0 ? (
        <p className="vazio">Nenhuma transação ainda. Adicione acima!</p>
      ) : (
        <ul className="lista-transacoes">
          {recentes.map((t) => (
            <li key={t.id} className="transacao-item">
              <div className="transacao-info">
                <span className={`transacao-tipo ${t.tipo}`}>
                  {t.tipo === "receita" ? "↑" : "↓"}
                </span>
                <div>
                  <p className="transacao-desc">{t.descricao}</p>
                  <p className="transacao-meta">
                    {t.mes}{t.categoria ? ` · ${t.categoria}` : ""}
                  </p>
                </div>
              </div>
              <div className="transacao-direita">
                <span className={`transacao-valor ${t.tipo}`}>
                  {t.tipo === "receita" ? "+" : "-"}{formatMoeda(t.valor)}
                </span>
                <button className="btn-remover" onClick={() => onRemover(t.id)}>✕</button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}