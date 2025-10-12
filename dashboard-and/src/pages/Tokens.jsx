import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Filter, Download, ExternalLink, Eye, Copy, Check } from 'lucide-react';

const Tokens = () => {
  const navigate = useNavigate();
  const [tokens, setTokens] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterDetran, setFilterDetran] = useState('all');
  const [copiedId, setCopiedId] = useState(null);

  useEffect(() => {
    // Simular carregamento de dados
    setTimeout(() => {
      setTokens([
        {
          tokenId: '0x7f8a9b2c3d4e5f6a7b8c9d0e1f2a3b4c',
          placa: 'ABC1D23',
          chassi: '9BWZZZ377VT004251',
          detran: 'DETRAN-SP',
          timestamp: '2025-10-05T14:30:00Z',
          blockNumber: 1234567,
          txHash: '0x9e3f8a7b6c5d4e3f2a1b0c9d8e7f6a5b',
          status: 'active',
          marca: 'Volkswagen',
          modelo: 'Gol',
          ano: 2025,
          cor: 'Branco'
        },
        {
          tokenId: '0x8g9b0c1d2e3f4g5h6i7j8k9l0m1n2o3p',
          placa: 'XYZ9K87',
          chassi: '9BWZZZ377VT004252',
          detran: 'DETRAN-RJ',
          timestamp: '2025-10-05T14:25:00Z',
          blockNumber: 1234566,
          txHash: '0x8e2f7a6b5c4d3e2f1a0b9c8d7e6f5a4b',
          status: 'active',
          marca: 'Chevrolet',
          modelo: 'Onix',
          ano: 2025,
          cor: 'Prata'
        },
        {
          tokenId: '0x9h0c1d2e3f4g5h6i7j8k9l0m1n2o3p4q',
          placa: 'DEF4G56',
          chassi: '9BWZZZ377VT004253',
          detran: 'DETRAN-SP',
          timestamp: '2025-10-05T14:12:00Z',
          blockNumber: 1234565,
          txHash: '0x7d1e6a5b4c3d2e1f0a9b8c7d6e5f4a3b',
          status: 'active',
          marca: 'Fiat',
          modelo: 'Argo',
          ano: 2025,
          cor: 'Vermelho'
        },
        {
          tokenId: '0xa1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6',
          placa: 'GHI7J89',
          chassi: '9BWZZZ377VT004254',
          detran: 'DETRAN-RJ',
          timestamp: '2025-10-05T13:45:00Z',
          blockNumber: 1234564,
          txHash: '0x6c0d5a4b3c2d1e0f9a8b7c6d5e4f3a2b',
          status: 'active',
          marca: 'Hyundai',
          modelo: 'HB20',
          ano: 2025,
          cor: 'Preto'
        },
        {
          tokenId: '0xb2c3d4e5f6g7h8i9j0k1l2m3n4o5p6q7',
          placa: 'JKL0M12',
          chassi: '9BWZZZ377VT004255',
          detran: 'DETRAN-SP',
          timestamp: '2025-10-05T13:20:00Z',
          blockNumber: 1234563,
          txHash: '0x5b9c4a3b2c1d0e9f8a7b6c5d4e3f2a1b',
          status: 'active',
          marca: 'Toyota',
          modelo: 'Corolla',
          ano: 2025,
          cor: 'Branco'
        }
      ]);
      setLoading(false);
    }, 600);
  }, []);

  const filteredTokens = tokens.filter(token => {
    const matchesSearch = 
      token.placa.toLowerCase().includes(searchTerm.toLowerCase()) ||
      token.chassi.toLowerCase().includes(searchTerm.toLowerCase()) ||
      token.tokenId.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesFilter = filterDetran === 'all' || token.detran === filterDetran;
    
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
      minute: '2-digit'
    });
  };

  const truncateHash = (hash) => {
    return `${hash.slice(0, 10)}...${hash.slice(-8)}`;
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
        <h1 className="text-3xl font-bold text-gray-900">Tokens Veiculares</h1>
        <p className="text-gray-600 mt-2">Gestão e consulta de tokens NFT emitidos na rede blockchain</p>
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
                placeholder="Buscar por placa, chassi ou token ID..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>

          {/* Filter by DETRAN */}
          <div>
            <select
              value={filterDetran}
              onChange={(e) => setFilterDetran(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">Todos os DETRANs</option>
              <option value="DETRAN-SP">DETRAN-SP</option>
              <option value="DETRAN-RJ">DETRAN-RJ</option>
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
          Mostrando <span className="font-semibold">{filteredTokens.length}</span> tokens
        </p>
      </div>

      {/* Tokens Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredTokens.map((token) => (
          <div key={token.tokenId} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
            {/* Header */}
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-xl font-bold text-gray-900">{token.placa}</h3>
                <p className="text-sm text-gray-600">{token.marca} {token.modelo} {token.ano}</p>
              </div>
              <span className="px-3 py-1 bg-green-100 text-green-700 text-xs font-semibold rounded-full">
                Ativo
              </span>
            </div>

            {/* Details */}
            <div className="space-y-3 mb-4">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">DETRAN:</span>
                <span className="text-sm font-semibold text-blue-600">{token.detran}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Chassi:</span>
                <span className="text-sm font-mono text-gray-900">{token.chassi}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Cor:</span>
                <span className="text-sm text-gray-900">{token.cor}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Data de Emissão:</span>
                <span className="text-sm text-gray-900">{formatDate(token.timestamp)}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Bloco:</span>
                <span className="text-sm font-mono text-gray-900">#{token.blockNumber}</span>
              </div>
            </div>

            {/* Token ID */}
            <div className="pt-4 border-t border-gray-200">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold text-gray-600 uppercase">Token ID</span>
                <button
                  onClick={() => copyToClipboard(token.tokenId, token.tokenId)}
                  className="text-gray-500 hover:text-gray-700"
                >
                  {copiedId === token.tokenId ? (
                    <Check className="w-4 h-4 text-green-600" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>
              <p className="text-xs font-mono text-gray-900 bg-gray-50 p-2 rounded break-all">
                {token.tokenId}
              </p>
            </div>

            {/* Actions */}
            <div className="mt-4 flex gap-2">
              <button 
                onClick={() => navigate(`/tokens/${token.tokenId}`)}
                className="flex-1 flex items-center justify-center px-4 py-2 bg-blue-50 text-blue-700 rounded-lg hover:bg-blue-100 transition-colors text-sm font-medium"
              >
                <Eye className="w-4 h-4 mr-2" />
                Ver Detalhes
              </button>
              <button className="flex items-center justify-center px-4 py-2 bg-gray-50 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors">
                <ExternalLink className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Empty state */}
      {filteredTokens.length === 0 && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Search className="w-8 h-8 text-gray-400" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Nenhum token encontrado</h3>
          <p className="text-gray-600">Tente ajustar os filtros de busca</p>
        </div>
      )}
    </div>
  );
};

export default Tokens;
