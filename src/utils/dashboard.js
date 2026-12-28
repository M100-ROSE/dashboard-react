export function ordenarProdutos(produtos = []) {
  return [...produtos].sort((a, b) => (b.vendas ?? 0) - (a.vendas ?? 0))
}

export function topProdutos(produtos = [], limite = 5) {
  return ordenarProdutos(produtos).slice(0, limite)
}

export function formatarMoeda(valor) {
  return Number(valor || 0).toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  })
}
