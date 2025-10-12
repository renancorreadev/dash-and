import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, ArrowRightLeft, MapPin, Building2, Calendar, ExternalLink, Copy, CheckCircle } from 'lucide-react';

const Transfers = () => {
  const navigate = useNavigate();
  const [transfers] = useState([
    {
      id: 1,
      txHash: '0xa1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0',
      placa: 'ABC1D23',
      chassi: '9BWZZZ377VT004251',
      tipo: 'Estadual',
      vendedor: {
        nome: 'João Silva Santos',
        cpf: '123.456.789-00',
        cidade: 'São Paulo',
        uf: 'SP'
      },
      comprador: {
        nome: 'Maria Oliveira Costa',
        cpf: '987.654.321-00',
        cidade: 'Campinas',
        uf: 'SP'
      },
      veiculo: {
        marca: 'Volkswagen',
        modelo: 'Gol',
        ano: 2020,
        cor: 'Branco'
      },
      valor: 45000.00,
      dataTransferencia: '2025-10-05T14:30:00Z',
      blockNumber: 1234580,
      detranOrigem: 'DETRAN-SP',
      detranDestino: 'DETRAN-SP',
      status: 'Confirmada'
    },
    {
      id: 2,
      txHash: '0xb2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1',
      placa: 'XYZ9K87',
      chassi: '9BWZZZ377VT004252',
      tipo: 'Interestadual',
      vendedor: {
        nome: 'Carlos Pereira Lima',
        cpf: '111.222.333-44',
        cidade: 'Rio de Janeiro',
        uf: 'RJ'
      },
      comprador: {
        nome: 'Ana Paula Souza',
        cpf: '555.666.777-88',
        cidade: 'São Paulo',
        uf: 'SP'
      },
      veiculo: {
        marca: 'Chevrolet',
        modelo: 'Onix',
        ano: 2021,
        cor: 'Prata'
      },
      valor: 52000.00,
      dataTransferencia: '2025-10-05T13:15:00Z',
      blockNumber: 1234578,
      detranOrigem: 'DETRAN-RJ',
      detranDestino: 'DETRAN-SP',
      status: 'Confirmada'
    },
    {
      id: 3,
      txHash: '0xc3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2',
      placa: 'DEF4G56',
      chassi: '9BWZZZ377VT004253',
      tipo: 'Estadual',
      vendedor: {
        nome: 'Roberto Alves Martins',
        cpf: '222.333.444-55',
        cidade: 'Belo Horizonte',
        uf: 'MG'
      },
      comprador: {
        nome: 'Juliana Costa Ribeiro',
        cpf: '666.777.888-99',
        cidade: 'Contagem',
        uf: 'MG'
      },
      veiculo: {
        marca: 'Fiat',
        modelo: 'Argo',
        ano: 2022,
        cor: 'Vermelho'
      },
      valor: 58000.00,
      dataTransferencia: '2025-10-05T11:45:00Z',
      blockNumber: 1234575,
      detranOrigem: 'DETRAN-MG',
      detranDestino: 'DETRAN-MG',
      status: 'Confirmada'
    },
    {
      id: 4,
      txHash: '0xd4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3',
      placa: 'GHI7J89',
      chassi: '9BWZZZ377VT004254',
      tipo: 'Interestadual',
      vendedor: {
        nome: 'Fernando Santos Silva',
        cpf: '333.444.555-66',
        cidade: 'Curitiba',
        uf: 'PR'
      },
      comprador: {
        nome: 'Patricia Lima Oliveira',
        cpf: '777.888.999-00',
        cidade: 'Florianópolis',
        uf: 'SC'
      },
      veiculo: {
        marca: 'Hyundai',
        modelo: 'HB20',
        ano: 2023,
        cor: 'Preto'
      },
      valor: 62000.00,
      dataTransferencia: '2025-10-05T10:20:00Z',
      blockNumber: 1234572,
      detranOrigem: 'DETRAN-PR',
      detranDestino: 'DETRAN-SC',
      status: 'Confirmada'
    },
    {
      id: 5,
      txHash: '0xe5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4',
      placa: 'JKL0M12',
      chassi: '9BWZZZ377VT004255',
      tipo: 'Interestadual',
      vendedor: {
        nome: 'Ricardo Mendes Costa',
        cpf: '444.555.666-77',
        cidade: 'Salvador',
        uf: 'BA'
      },
      comprador: {
        nome: 'Camila Rodrigues Santos',
        cpf: '888.999.000-11',
        cidade: 'Recife',
        uf: 'PE'
      },
      veiculo: {
        marca: 'Toyota',
        modelo: 'Corolla',
        ano: 2024,
        cor: 'Branco'
      },
      valor: 125000.00,
      dataTransferencia: '2025-10-05T09:00:00Z',
      blockNumber: 1234570,
      detranOrigem: 'DETRAN-BA',
      detranDestino: 'DETRAN-PE',
      status: 'Confirmada'
    },
    {
      id: 6,
      txHash: '0xf6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5',
      placa: 'MNO3P45',
      chassi: '9BWZZZ377VT004256',
      tipo: 'Estadual',
      vendedor: {
        nome: 'Lucas Ferreira Alves',
        cpf: '555.666.777-88',
        cidade: 'Porto Alegre',
        uf: 'RS'
      },
      comprador: {
        nome: 'Beatriz Silva Martins',
        cpf: '999.000.111-22',
        cidade: 'Caxias do Sul',
        uf: 'RS'
      },
      veiculo: {
        marca: 'Honda',
        modelo: 'Civic',
        ano: 2023,
        cor: 'Cinza'
      },
      valor: 98000.00,
      dataTransferencia: '2025-10-04T16:30:00Z',
      blockNumber: 1234565,
      detranOrigem: 'DETRAN-RS',
      detranDestino: 'DETRAN-RS',
      status: 'Confirmada'
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [copiedHash, setCopiedHash] = useState(null);

  const handleCopyHash = (hash) => {
    navigator.clipboard.writeText(hash);
    setCopiedHash(hash);
    setTimeout(() => setCopiedHash(null), 2000);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString('pt-BR');
  };

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(value);
  };

  const filteredTransfers = transfers.filter(transfer => {
    const matchesSearch = 
      transfer.placa.toLowerCase().includes(searchTerm.toLowerCase()) ||
      transfer.chassi.toLowerCase().includes(searchTerm.toLowerCase()) ||
      transfer.vendedor.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
      transfer.comprador.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
      transfer.txHash.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesType = filterType === 'all' || transfer.tipo === filterType;
    
    return matchesSearch && matchesType;
  });

  const estaduais = transfers.filter(t => t.tipo === 'Estadual').length;
  const interestaduais = transfers.filter(t => t.tipo === 'Interestadual').length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Transferências de Veículos</h1>
        <p className="text-gray-600 mt-2">Registro de transferências entre compradores e vendedores na blockchain</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total de Transferências</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">{transfers.length}</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <ArrowRightLeft className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Estaduais</p>
              <p className="text-3xl font-bold text-green-600 mt-2">{estaduais}</p>
            </div>
            <div className="w-12 h-12 bg-green-50 rounded-lg flex items-center justify-center">
              <MapPin className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Interestaduais</p>
              <p className="text-3xl font-bold text-purple-600 mt-2">{interestaduais}</p>
            </div>
            <div className="w-12 h-12 bg-purple-50 rounded-lg flex items-center justify-center">
              <Building2 className="w-6 h-6 text-purple-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Hoje</p>
              <p className="text-3xl font-bold text-blue-600 mt-2">5</p>
            </div>
            <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center">
              <Calendar className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="md:col-span-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Buscar por placa, chassi, nome ou hash..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>

          <div>
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">Todos os Tipos</option>
              <option value="Estadual">Estadual</option>
              <option value="Interestadual">Interestadual</option>
            </select>
          </div>
        </div>
      </div>

      {/* Results count */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-600">
          Mostrando <span className="font-semibold">{filteredTransfers.length}</span> transferências
        </p>
      </div>

      {/* Transfers List */}
      <div className="space-y-4">
        {filteredTransfers.map((transfer) => (
          <div key={transfer.id} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
            <div className="p-6">
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                    transfer.tipo === 'Estadual' ? 'bg-green-100' : 'bg-purple-100'
                  }`}>
                    {transfer.tipo === 'Estadual' ? (
                      <MapPin className={`w-6 h-6 ${transfer.tipo === 'Estadual' ? 'text-green-600' : 'text-purple-600'}`} />
                    ) : (
                      <Building2 className="w-6 h-6 text-purple-600" />
                    )}
                  </div>
                  <div>
                    <div className="flex items-center space-x-2">
                      <h3 className="text-lg font-bold text-gray-900">{transfer.placa}</h3>
                      <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
                        transfer.tipo === 'Estadual' 
                          ? 'bg-green-100 text-green-700' 
                          : 'bg-purple-100 text-purple-700'
                      }`}>
                        {transfer.tipo}
                      </span>
                    </div>
                    <p className="text-sm text-gray-500 mt-1">
                      {transfer.veiculo.marca} {transfer.veiculo.modelo} {transfer.veiculo.ano} - {transfer.veiculo.cor}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-lg font-bold text-gray-900">{formatCurrency(transfer.valor)}</p>
                  <p className="text-xs text-gray-500 mt-1">{formatDate(transfer.dataTransferencia)}</p>
                </div>
              </div>

              {/* Transfer Flow */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                {/* Vendedor */}
                <div className="bg-red-50 rounded-lg p-4">
                  <p className="text-xs font-semibold text-red-600 uppercase mb-2">Vendedor</p>
                  <p className="text-sm font-semibold text-gray-900">{transfer.vendedor.nome}</p>
                  <p className="text-xs text-gray-600 mt-1">CPF: {transfer.vendedor.cpf}</p>
                  <p className="text-xs text-gray-600">{transfer.vendedor.cidade} - {transfer.vendedor.uf}</p>
                  <p className="text-xs font-medium text-blue-600 mt-2">{transfer.detranOrigem}</p>
                </div>

                {/* Arrow */}
                <div className="flex items-center justify-center">
                  <ArrowRightLeft className="w-8 h-8 text-gray-400" />
                </div>

                {/* Comprador */}
                <div className="bg-green-50 rounded-lg p-4">
                  <p className="text-xs font-semibold text-green-600 uppercase mb-2">Comprador</p>
                  <p className="text-sm font-semibold text-gray-900">{transfer.comprador.nome}</p>
                  <p className="text-xs text-gray-600 mt-1">CPF: {transfer.comprador.cpf}</p>
                  <p className="text-xs text-gray-600">{transfer.comprador.cidade} - {transfer.comprador.uf}</p>
                  <p className="text-xs font-medium text-blue-600 mt-2">{transfer.detranDestino}</p>
                </div>
              </div>

              {/* Blockchain Info */}
              <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                <div className="flex items-center space-x-4">
                  <div>
                    <p className="text-xs text-gray-500">Hash da Transação</p>
                    <div className="flex items-center space-x-2 mt-1">
                      <code className="text-xs font-mono text-gray-900">
                        {transfer.txHash.substring(0, 20)}...{transfer.txHash.substring(transfer.txHash.length - 8)}
                      </code>
                      <button
                        onClick={() => handleCopyHash(transfer.txHash)}
                        className="text-gray-400 hover:text-gray-600"
                      >
                        {copiedHash === transfer.txHash ? (
                          <CheckCircle className="w-4 h-4 text-green-500" />
                        ) : (
                          <Copy className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Bloco</p>
                    <p className="text-sm font-mono text-gray-900 mt-1">#{transfer.blockNumber}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Chassi</p>
                    <p className="text-sm font-mono text-gray-900 mt-1">{transfer.chassi}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="flex items-center text-sm text-green-600">
                    <CheckCircle className="w-4 h-4 mr-1" />
                    {transfer.status}
                  </span>
                  <button 
                    onClick={() => navigate(`/transfers/${transfer.id}`)}
                    className="text-blue-600 hover:text-blue-800"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Transfers;
