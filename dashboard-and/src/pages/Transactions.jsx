import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Download, ExternalLink, Copy, Check, Filter } from 'lucide-react';

const Transactions = () => {
  const navigate = useNavigate();
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [copiedId, setCopiedId] = useState(null);

  useEffect(() => {
    setTimeout(() => {
      setTransactions([
        {
          txHash: '0x9e3f8a7b6c5d4e3f2a1b0c9d8e7f6a5b4c3d2e1f',
          blockNumber: 1234567,
          timestamp: '2025-10-05T14:30:00Z',
          from: '0x1234567890abcdef1234567890abcdef12345678',
          to: '0xabcdef1234567890abcdef1234567890abcdef12',
          type: 'mint',
          gasUsed: 85000,
          gasPrice: '20 Gwei',
          status: 'success',
          value: '0 ETH',
          placa: 'ABC1D23'
        },
        {
          txHash: '0x8e2f7a6b5c4d3e2f1a0b9c8d7e6f5a4b3c2d1e0f',
          blockNumber: 1234566,
          timestamp: '2025-10-05T14:25:00Z',
          from: '0x2345678901bcdef2345678901bcdef2345678901',
          to: '0xbcdef2345678901bcdef2345678901bcdef23456',
          type: 'mint',
          gasUsed: 87000,
          gasPrice: '21 Gwei',
          status: 'success',
          value: '0 ETH',
          placa: 'XYZ9K87'
        },
        {
          txHash: '0x7d1e6a5b4c3d2e1f0a9b8c7d6e5f4a3b2c1d0e9f',
          blockNumber: 1234565,
          timestamp: '2025-10-05T14:12:00Z',
          from: '0x3456789012cdef3456789012cdef3456789012cd',
          to: '0xcdef3456789012cdef3456789012cdef34567890',
          type: 'mint',
          gasUsed: 84500,
          gasPrice: '19 Gwei',
          status: 'success',
          value: '0 ETH',
          placa: 'DEF4G56'
        },
        {
          txHash: '0x6c0d5a4b3c2d1e0f9a8b7c6d5e4f3a2b1c0d9e8f',
          blockNumber: 1234564,
          timestamp: '2025-10-05T13:45:00Z',
          from: '0x4567890123def4567890123def4567890123def4',
          to: '0xdef4567890123def4567890123def4567890123d',
          type: 'transfer',
          gasUsed: 65000,
          gasPrice: '18 Gwei',
          status: 'success',
          value: '0 ETH',
          placa: 'GHI7J89'
        },
        {
          txHash: '0x5b9c4a3b2c1d0e9f8a7b6c5d4e3f2a1b0c9d8e7f',
          blockNumber: 1234563,
          timestamp: '2025-10-05T13:20:00Z',
          from: '0x567890124ef567890124ef567890124ef567890',
          to: '0xef567890124ef567890124ef567890124ef56789',
          type: 'mint',
          gasUsed: 86000,
          gasPrice: '20 Gwei',
          status: 'success',
          value: '0 ETH',
          placa: 'JKL0M12'
        },
        {
          txHash: '0x4a8b3a2b1c0d9e8f7a6b5c4d3e2f1a0b9c8d7e6f',
          blockNumber: 1234562,
          timestamp: '2025-10-05T12:55:00Z',
          from: '0x67890125f67890125f67890125f67890125f6789',
          to: '0xf67890125f67890125f67890125f67890125f678',
          type: 'update',
          gasUsed: 45000,
          gasPrice: '19 Gwei',
          status: 'success',
          value: '0 ETH',
          placa: 'MNO3P45'
        }
      ]);
      setLoading(false);
    }, 600);
  }, []);

  const filteredTransactions = transactions.filter(tx => {
    const matchesSearch = 
      tx.txHash.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tx.placa.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tx.blockNumber.toString().includes(searchTerm);
    
    const matchesFilter = filterType === 'all' || tx.type === filterType;
    
    return matchesSearch && matchesFilter;
  });

  const copyToClipboard = (text, id) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
  };

  const truncateHash = (hash) => {
    return `${hash.slice(0, 10)}...${hash.slice(-8)}`;
  };

  const getTypeLabel = (type) => {
    const types = {
      mint: { label: 'Mint', color: 'bg-green-100 text-green-700' },
      transfer: { label: 'Transfer', color: 'bg-blue-100 text-blue-700' },
      update: { label: 'Update', color: 'bg-yellow-100 text-yellow-700' },
      burn: { label: 'Burn', color: 'bg-red-100 text-red-700' }
    };
    return types[type] || types.mint;
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Logs de Transações</h1>
        <p className="text-gray-600 mt-2">Auditoria completa de todas as transações na rede blockchain</p>
      </div>

      {/* Filters and Search */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Search */}
          <div className="md:col-span-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Buscar por hash, placa ou número do bloco..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>

          {/* Filter by Type */}
          <div>
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">Todos os Tipos</option>
              <option value="mint">Mint</option>
              <option value="transfer">Transfer</option>
              <option value="update">Update</option>
              <option value="burn">Burn</option>
            </select>
          </div>
        </div>

        {/* Export button */}
        <div className="mt-4 flex justify-end">
          <button className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
            <Download className="w-4 h-4 mr-2" />
            Exportar CSV
          </button>
        </div>
      </div>

      {/* Results count */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-600">
          Mostrando <span className="font-semibold">{filteredTransactions.length}</span> transações
        </p>
      </div>

      {/* Transactions Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Hash da Transação
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Bloco
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Tipo
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Placa
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Data/Hora
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Ações
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredTransactions.map((tx) => {
                const typeInfo = getTypeLabel(tx.type);
                return (
                  <tr key={tx.txHash} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center space-x-2">
                        <span className="text-sm font-mono text-gray-900">
                          {truncateHash(tx.txHash)}
                        </span>
                        <button
                          onClick={() => copyToClipboard(tx.txHash, tx.txHash)}
                          className="text-gray-400 hover:text-gray-600"
                        >
                          {copiedId === tx.txHash ? (
                            <Check className="w-4 h-4 text-green-600" />
                          ) : (
                            <Copy className="w-4 h-4" />
                          )}
                        </button>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="text-sm font-mono text-gray-900">#{tx.blockNumber}</span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 py-1 text-xs font-semibold rounded-full ${typeInfo.color}`}>
                        {typeInfo.label}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="text-sm font-semibold text-gray-900">{tx.placa}</span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="text-sm text-gray-600">{formatDate(tx.timestamp)}</span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="flex items-center text-sm text-green-600">
                        <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                        Sucesso
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <button 
                        onClick={() => navigate(`/transactions/${tx.txHash}`)}
                        className="text-blue-600 hover:text-blue-800"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Empty state */}
      {filteredTransactions.length === 0 && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Search className="w-8 h-8 text-gray-400" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Nenhuma transação encontrada</h3>
          <p className="text-gray-600">Tente ajustar os filtros de busca</p>
        </div>
      )}
    </div>
  );
};

export default Transactions;
