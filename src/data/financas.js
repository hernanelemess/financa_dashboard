// Categorias disponíveis para despesas
export const CATEGORIAS = [
  "Moradia",
  "Alimentação",
  "Transporte",
  "Saúde",
  "Lazer",
  "Educação",
  "Outros",
];

export const MESES = [
  "Jan","Fev","Mar","Abr","Mai","Jun",
  "Jul","Ago","Set","Out","Nov","Dez",
];

// Transações iniciais de exemplo para não começar vazio
export const transacoesIniciais = [
  { id: 1, tipo: "receita", descricao: "Salário", categoria: "", mes: "Jan", valor: 5200 },
  { id: 2, tipo: "despesa", descricao: "Aluguel", categoria: "Moradia", mes: "Jan", valor: 1800 },
  { id: 3, tipo: "despesa", descricao: "Mercado", categoria: "Alimentação", mes: "Jan", valor: 900 },
  { id: 4, tipo: "receita", descricao: "Freelance", categoria: "", mes: "Fev", valor: 1500 },
  { id: 5, tipo: "despesa", descricao: "Gasolina", categoria: "Transporte", mes: "Fev", valor: 400 },
  { id: 6, tipo: "despesa", descricao: "Academia", categoria: "Saúde", mes: "Fev", valor: 120 },
  { id: 7, tipo: "receita", descricao: "Salário", categoria: "", mes: "Mar", valor: 5200 },
  { id: 8, tipo: "despesa", descricao: "Aluguel", categoria: "Moradia", mes: "Mar", valor: 1800 },
  { id: 9, tipo: "despesa", descricao: "Cinema", categoria: "Lazer", mes: "Mar", valor: 80 },
];

// Calcula todos os dados dos gráficos a partir das transações
export function calcularDados(transacoes) {
  // Receita e despesa por mês
  const dadosMensais = MESES.map((mes) => {
    const receita = transacoes
      .filter((t) => t.mes === mes && t.tipo === "receita")
      .reduce((s, t) => s + t.valor, 0);
    const despesa = transacoes
      .filter((t) => t.mes === mes && t.tipo === "despesa")
      .reduce((s, t) => s + t.valor, 0);
    return { mes, receita, despesa, saldo: receita - despesa };
  });

  // Saldo acumulado
  let acum = 0;
  const saldoAcumulado = dadosMensais.map((d) => {
    acum += d.saldo;
    return { mes: d.mes, saldo: acum };
  });

  // Despesas por categoria
  const despesasPorCategoria = CATEGORIAS.map((categoria) => ({
    categoria,
    valor: transacoes
      .filter((t) => t.tipo === "despesa" && t.categoria === categoria)
      .reduce((s, t) => s + t.valor, 0),
  })).filter((d) => d.valor > 0);

  const totalReceita = transacoes
    .filter((t) => t.tipo === "receita")
    .reduce((s, t) => s + t.valor, 0);

  const totalDespesa = transacoes
    .filter((t) => t.tipo === "despesa")
    .reduce((s, t) => s + t.valor, 0);

  return {
    dadosMensais,
    saldoAcumulado,
    despesasPorCategoria,
    distribuicaoDespesas: despesasPorCategoria.map((d) => ({
      name: d.categoria,
      value: d.valor,
    })),
    totalReceita,
    totalDespesa,
    saldoTotal: totalReceita - totalDespesa,
  };
}