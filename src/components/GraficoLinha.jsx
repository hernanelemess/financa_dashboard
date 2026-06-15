import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const formatMoeda = (v) =>
  `R$ ${(v / 1000).toFixed(1)}k`;

export default function GraficoLinha({ dados }) {
  return (
    <div className="grafico-card">
      <h2 className="grafico-titulo">Receitas vs Despesas — Mensal</h2>
      <p className="grafico-subtitulo">
        Comparativo mês a mês entre entradas e saídas
      </p>
      <ResponsiveContainer width="100%" height={280}>
        <LineChart data={dados} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis dataKey="mes" tick={{ fontSize: 12 }} />
          <YAxis tickFormatter={formatMoeda} tick={{ fontSize: 12 }} />
          <Tooltip
            formatter={(value) =>
              value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })
            }
          />
          <Legend />
          <Line
            type="monotone"
            dataKey="receita"
            name="Receita"
            stroke="#22c55e"
            strokeWidth={2.5}
            dot={{ r: 4 }}
            activeDot={{ r: 6 }}
          />
          <Line
            type="monotone"
            dataKey="despesa"
            name="Despesa"
            stroke="#ef4444"
            strokeWidth={2.5}
            dot={{ r: 4 }}
            activeDot={{ r: 6 }}
          />
          
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
