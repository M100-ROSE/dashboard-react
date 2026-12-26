import React from 'react'

const DATA = [
  { product: 'Produto A', sales: 120 },
  { product: 'Produto B', sales: 95 },
  { product: 'Produto C', sales: 143 },
  { product: 'Produto D', sales: 78 },
  { product: 'Produto E', sales: 112 },
]

function ProdutoTable() {
  const sorted = [...DATA].sort((a, b) => b.sales - a.sales)
  return (
    <div className="table-wrapper">
      <table className="data-table">
        <thead>
          <tr>
            <th>Produto</th>
            <th>Vendas</th>
          </tr>
        </thead>
        <tbody>
          {sorted.map((item, idx) => (
            <tr key={idx} style={{ borderBottom: '1px solid var(--border)' }}>
              <td>{item.product}</td>
              <td>${item.sales}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default ProdutoTable
