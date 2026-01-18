import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import FAQ from './pages/FAQ'
import Docs from './pages/Docs'
import DepositBasic from './pages/deposit/DepositBasic'
import DepositInput from './pages/deposit/DepositInput'
import ApproveSpending from './pages/deposit/ApproveSpending'
import AnonymitySet from './pages/deposit/AnonymitySet'
import SaveNote from './pages/deposit/SaveNote'
import SecureNote from './pages/deposit/SecureNote'
import PoolStatistic from './pages/deposit/PoolStatistic'
import DepositHistory from './pages/deposit/DepositHistory'

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/docs" element={<Docs />} />
        
        {/* Deposit Flow Routes */}
        <Route path="/deposit" element={<DepositBasic />} />
        <Route path="/deposit/input" element={<DepositInput />} />
        <Route path="/deposit/approve" element={<ApproveSpending />} />
        <Route path="/deposit/anonymity" element={<AnonymitySet />} />
        <Route path="/deposit/save-note" element={<SaveNote />} />
        <Route path="/deposit/note" element={<SecureNote />} />
        <Route path="/deposit/stats" element={<PoolStatistic />} />
        <Route path="/deposit/history" element={<DepositHistory />} />
      </Routes>
    </Router>
  )
}

export default App
