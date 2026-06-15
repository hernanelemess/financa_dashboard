import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";

const CORES = ["#6366f1","#8b5cf6","#a78bfa","#c4b5fd","#ddd6fe","#ede9fe","#f5f3ff"];

export default function GraficoBarra({ dados }) {
  return (
    <div className="grafico-card">
      <h2 className="grafico-titulo">Despesas por Categoria</h2>
      <p className="grafico-subtitulo">Quanto foi gasto em cada área no último mês</p>
      <ResponsiveContainer width="100%" height={280}>
        <BarChart data={dados} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis dataKey="categoria" tick={{ fontSize: 11 }} />
          <YAxis
            tickFormatter={(v) => `R$${v}`}
            tick={{ fontSize: 12 }}
          />
          <Tooltip
            formatter={(value) =>
              value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })
            }
          />
          <Bar dataKey="valor" name="Valor" radius={[6, 6, 0, 0]}>
            {dados.map((_, i) => (
              <Cell key={i} fill={CORES[i % CORES.length]} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
