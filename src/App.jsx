import KpiCard from './components/KpiCard.jsx'
import BarChart from './components/BarChart.jsx'
import ProdutoTable from './components/ProdutoTable.jsx'

function App() {
  const totalVendas = 548

  return (
    <div className="dashboard">
      <h1>Dashboard de Vendas</h1>

      <div className="kpis">
        <KpiCard title="Total de Vendas" value={`$${totalVendas}`} />
      </div>

      <div className="charts-section">
        <div className="chart-panel">
          <BarChart />
        </div>
        <div className="table-panel">
          <h2>Top 5 Produtos</h2>
          <ProdutoTable />
        </div>
      </div>
    </div>
  )
}

export default App
