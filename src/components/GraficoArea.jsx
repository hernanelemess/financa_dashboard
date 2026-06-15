import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const formatMoeda = (v) => `R$ ${(v / 1000).toFixed(1)}k`;

export default function GraficoArea({ dados }) {
  return (
    <div className="grafico-card">
      <h2 className="grafico-titulo">Saldo Acumulado no Ano</h2>
      <p className="grafico-subtitulo">Evolução do patrimônio ao longo dos meses</p>
      <ResponsiveContainer width="100%" height={280}>
        <AreaChart data={dados} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="gradSaldo" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis dataKey="mes" tick={{ fontSize: 12 }} />
          <YAxis tickFormatter={formatMoeda} tick={{ fontSize: 12 }} />
          <Tooltip
            formatter={(value) =>
              value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })
            }
          />
          <Area
            type="monotone"
            dataKey="saldo"
            name="Saldo Acumulado"
            stroke="#3b82f6"
            strokeWidth={2.5}
            fill="url(#gradSaldo)"
            dot={{ r: 4, fill: "#3b82f6" }}
            activeDot={{ r: 6 }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
