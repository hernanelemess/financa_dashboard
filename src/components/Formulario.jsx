import { useState } from "react";
import { CATEGORIAS, MESES } from "../data/financas";

export default function Formulario({ onAdicionar }) {
  const [form, setForm] = useState({
    tipo: "despesa",
    descricao: "",
    categoria: "Alimentação",
    mes: "Jan",
    valor: "",
  });
  const [erro, setErro] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErro("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.descricao.trim()) return setErro("Informe uma descrição.");
    const valor = parseFloat(form.valor);
    if (!valor || valor <= 0) return setErro("Informe um valor válido.");

    onAdicionar({
      id: Date.now(),
      tipo: form.tipo,
      descricao: form.descricao.trim(),
      categoria: form.tipo === "despesa" ? form.categoria : "",
      mes: form.mes,
      valor,
    });

    setForm({ ...form, descricao: "", valor: "" });
  };

  return (
    <div className="formulario-card">
      <h2 className="grafico-titulo">Nova Transação</h2>
      <p className="grafico-subtitulo">Adicione uma receita ou despesa</p>

      <form onSubmit={handleSubmit} className="form">
        {/* Tipo */}
        <div className="tipo-toggle">
          <button
            type="button"
            className={`tipo-btn ${form.tipo === "receita" ? "tipo-ativo-receita" : ""}`}
            onClick={() => setForm({ ...form, tipo: "receita" })}
          >
            ↑ Receita
          </button>
          <button
            type="button"
            className={`tipo-btn ${form.tipo === "despesa" ? "tipo-ativo-despesa" : ""}`}
            onClick={() => setForm({ ...form, tipo: "despesa" })}
          >
            ↓ Despesa
          </button>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Descrição</label>
            <input
              name="descricao"
              value={form.descricao}
              onChange={handleChange}
              placeholder="Ex: Salário, Aluguel..."
            />
          </div>
          <div className="form-group">
            <label>Valor (R$)</label>
            <input
              name="valor"
              type="number"
              min="0.01"
              step="0.01"
              value={form.valor}
              onChange={handleChange}
              placeholder="0,00"
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Mês</label>
            <select name="mes" value={form.mes} onChange={handleChange}>
              {MESES.map((m) => <option key={m}>{m}</option>)}
            </select>
          </div>
          {form.tipo === "despesa" && (
            <div className="form-group">
              <label>Categoria</label>
              <select name="categoria" value={form.categoria} onChange={handleChange}>
                {CATEGORIAS.map((c) => <option key={c}>{c}</option>)}
              </select>
            </div>
          )}
        </div>

        {erro && <p className="form-erro">{erro}</p>}

        <button type="submit" className={`btn-submit ${form.tipo === "receita" ? "btn-receita" : "btn-despesa"}`}>
          + Adicionar {form.tipo === "receita" ? "Receita" : "Despesa"}
        </button>
      </form>
    </div>
  );
}