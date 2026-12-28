import { topProdutos, formatarMoeda } from '../utils/dashboard.js'

function ProdutoTable({ data = [] }) {
  const top = topProdutos(data, 5)

  if (!top.length) {
    return <p>Sem produtos para exibir.</p>
  }

  return (
    <div className="table-wrapper">
      <table className="data-table">
        <thead>
          <tr>
            <th>Produto</th>
            <th>Vendas</th>
            <th>Receita</th>
          </tr>
        </thead>
        <tbody>
          {top.map((item) => (
            <tr key={item.produto} style={{ borderBottom: '1px solid var(--border)' }}>
              <td>{item.produto}</td>
              <td>{item.vendas}</td>
              <td>{formatarMoeda(item.receita)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default ProdutoTable
