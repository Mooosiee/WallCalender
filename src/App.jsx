import Navbar from './components/Navbar'
import Dashboard from './routes/Dashboard'
import Transactions from './routes/Transactions'
import Insights from './routes/Insights'

function App() {
  return (
    <div>
      <Navbar />
      <Dashboard />
      <Transactions />
      <Insights />
    </div>
  )
}

export default App
