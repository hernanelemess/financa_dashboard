import { useState } from "react";
import Cards from "./components/Cards";
import GraficoLinha from "./components/GraficoLinha";
import GraficoBarra from "./components/GraficoBarra";
import GraficoPizza from "./components/GraficoPizza";
import GraficoArea from "./components/GraficoArea";
import Formulario from "./components/Formulario";
import Transacoes from "./components/Transacoes";
import { transacoesIniciais, calcularDados } from "./data/financas";
import "./App.css";

export default function App() {
  const [transacoes, setTransacoes] = useState(transacoesIniciais);

  const adicionar = (t) => setTransacoes((prev) => [...prev, t]);
  const remover = (id) => setTransacoes((prev) => prev.filter((t) => t.id !== id));

  const {
    dadosMensais,
    saldoAcumulado,
    despesasPorCategoria,
    distribuicaoDespesas,
    totalReceita,
    totalDespesa,
    saldoTotal,
  } = calcularDados(transacoes);

  return (
    <div className="app">
      <header className="header">
        <div className="header-content">
          <div>
            <h1 className="header-titulo">Finanças</h1>
            <p className="header-sub">Dashboard Financeiro Pessoal</p>
          </div>
          <span className="header-badge">Recharts</span>
        </div>
      </header>

      <main className="main">
        <Cards totalReceita={totalReceita} totalDespesa={totalDespesa} saldoTotal={saldoTotal} />

        <div className="graficos-grid-2">
          <Formulario onAdicionar={adicionar} />
          <Transacoes transacoes={transacoes} onRemover={remover} />
        </div>

        <div className="graficos-grid-full">
          <GraficoLinha dados={dadosMensais} />
        </div>

        <div className="graficos-grid-2">
          <GraficoBarra dados={despesasPorCategoria} />
          <GraficoPizza dados={distribuicaoDespesas} />
        </div>

        <div className="graficos-grid-full">
          <GraficoArea dados={saldoAcumulado} />
        </div>
      </main>

      <footer className="footer">
        
      </footer>
    </div>
  );
}