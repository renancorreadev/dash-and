import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Tokens from './pages/Tokens';
import TokenDetail from './pages/TokenDetail';
import Transactions from './pages/Transactions';
import TransactionDetail from './pages/TransactionDetail';
import Transfers from './pages/Transfers';
import TransferDetail from './pages/TransferDetail';
import Users from './pages/Users';
import Participants from './pages/Participants';
import Compliance from './pages/Compliance';
import Settings from './pages/Settings';
import './App.css';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/tokens" element={<Tokens />} />
          <Route path="/tokens/:tokenId" element={<TokenDetail />} />
          <Route path="/transactions" element={<Transactions />} />
          <Route path="/transactions/:txHash" element={<TransactionDetail />} />
          <Route path="/transfers" element={<Transfers />} />
          <Route path="/transfers/:transferId" element={<TransferDetail />} />
          <Route path="/users" element={<Users />} />
          <Route path="/participants" element={<Participants />} />
          <Route path="/compliance" element={<Compliance />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
