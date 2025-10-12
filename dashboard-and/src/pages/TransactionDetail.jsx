import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  Copy, 
  CheckCircle, 
  ExternalLink,
  Hash,
  Clock,
  Building2,
  FileText,
  Shield,
  Activity,
  Database,
  Zap,
  CheckSquare
} from 'lucide-react';

const TransactionDetail = () => {
  const { txHash } = useParams();
  const navigate = useNavigate();
  const [copiedHash, setCopiedHash] = useState(null);

  // Mock data
  const transaction = {
    hash: txHash || '0xa1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2',
    blockNumber: 1234567,
    timestamp: '2025-10-05T14:30:25Z',
    from: '0x5B38Da6a701c568545dCfcB03FcB875f56beddC4',
    to: '0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb',
    value: '0',
    type: 'Emissão de Token',
    status: 'Confirmado',
    confirmations: 1523,
    
    // Dados da transação
    data: {
      function: 'mintVehicleNFT',
      parameters: {
        placa: 'ABC1D23',
        chassi: '9BWZZZ377VT004251',
        renavam: '00123456789',
        detran: 'DETRAN-SP',
        proprietario: '0x123...789',
        metadata: 'ipfs://QmX8j9Kc3L2nP5vR7tY1mW9sH4fG6dA8bC0eF2gH3iJ4kL5'
      }
    },

    // Informações do bloco
    block: {
      number: 1234567,
      hash: '0xb2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2c3',
      timestamp: '2025-10-05T14:30:25Z',
      miner: 'DETRAN-SP Node',
      difficulty: 'N/A (PoA)',
      totalDifficulty: 'N/A (PoA)',
      size: '2.4 KB',
      transactionCount: 12
    },

    // Logs de eventos
    logs: [
      {
        address: '0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb',
        topics: [
          '0xddf252ad1be2c89b69c2b068fc378daa952ba7f163c4a11628f55a4df523b3ef',
          '0x0000000000000000000000000000000000000000000000000000000000000000',
          '0x0000000000000000005b38da6a701c568545dcfcb03fcb875f56beddc4000000'
        ],
        data: '0x0000000000000000000000000000000000000000000000000000000000000001',
        event: 'Transfer',
        decoded: {
          from: '0x0000000000000000000000000000000000000000',
          to: '0x5B38Da6a701c568545dCfcB03FcB875f56beddC4',
          tokenId: '1'
        }
      },
      {
        address: '0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb',
        topics: [
          '0x8c5be1e5ebec7d5bd14f71427d1e84f3dd0314c0f7b2291e5b200ac8c7c3b925'
        ],
        data: '0x000000000000000000000000000000000000000000000000000000000000002',
        event: 'VehicleMinted',
        decoded: {
          placa: 'ABC1D23',
          chassi: '9BWZZZ377VT004251',
          detran: 'DETRAN-SP',
          timestamp: '2025-10-05T14:30:25Z'
        }
      }
    ],

    // State changes
    stateChanges: [
      {
        address: '0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb',
        storage: [
          {
            key: '0x0000000000000000000000000000000000000000000000000000000000000001',
            before: '0x0000000000000000000000000000000000000000000000000000000000000000',
            after: '0x0000000000000000005b38da6a701c568545dcfcb03fcb875f56beddc4'
          }
        ]
      }
    ],

    // Metadados
    metadata: {
      nonce: 42,
      position: 5,
      inputData: '0x40c10f19000000000000000000000000...',
      v: '0x1b',
      r: '0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef',
      s: '0xfedcba0987654321fedcba0987654321fedcba0987654321fedcba0987654321'
    },

    // Validações
    validations: [
      {
        validator: 'DETRAN-SP',
        status: 'Aprovado',
        timestamp: '2025-10-05T14:30:26Z',
        signature: '0xabc...def'
      },
      {
        validator: 'SENATRAN',
        status: 'Aprovado',
        timestamp: '2025-10-05T14:30:28Z',
        signature: '0x123...789'
      },
      {
        validator: 'DENATRAN',
        status: 'Aprovado',
        timestamp: '2025-10-05T14:30:30Z',
        signature: '0x456...012'
      }
    ]
  };

  const handleCopyHash = (hash) => {
    navigator.clipboard.writeText(hash);
    setCopiedHash(hash);
    setTimeout(() => setCopiedHash(null), 2000);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString('pt-BR');
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Confirmado':
        return 'bg-green-100 text-green-700';
      case 'Pendente':
        return 'bg-yellow-100 text-yellow-700';
      case 'Falhou':
        return 'bg-red-100 text-red-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <button
            onClick={() => navigate('/transactions')}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-gray-600" />
          </button>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Detalhes da Transação</h1>
            <p className="text-gray-600 mt-1">Informações completas da transação blockchain</p>
          </div>
        </div>
        <span className={`px-4 py-2 rounded-lg font-semibold ${getStatusColor(transaction.status)}`}>
          {transaction.status}
        </span>
      </div>

      {/* Main Info Card */}
      <div className="bg-gradient-to-br from-purple-600 to-purple-800 rounded-xl shadow-lg p-8 text-white">
        <div className="flex items-start justify-between mb-6">
          <div className="flex items-center space-x-4">
            <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
              <Activity className="w-8 h-8 text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-bold">{transaction.type}</h2>
              <p className="text-purple-100 mt-1">Bloco #{transaction.blockNumber}</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-purple-100 text-sm">Confirmações</p>
            <p className="text-3xl font-bold mt-1">{transaction.confirmations}</p>
          </div>
        </div>

        <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
          <p className="text-purple-100 text-sm mb-2">Transaction Hash</p>
          <div className="flex items-center justify-between">
            <code className="font-mono text-sm break-all">{transaction.hash}</code>
            <button
              onClick={() => handleCopyHash(transaction.hash)}
              className="ml-4 text-white/80 hover:text-white"
            >
              {copiedHash === transaction.hash ? (
                <CheckCircle className="w-5 h-5" />
              ) : (
                <Copy className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Grid de Informações Principais */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Informações Gerais */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center space-x-3 mb-6">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
              <FileText className="w-5 h-5 text-blue-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900">Informações Gerais</h3>
          </div>

          <div className="space-y-4">
            <div>
              <p className="text-sm text-gray-500">Timestamp</p>
              <div className="flex items-center space-x-2 mt-1">
                <Clock className="w-4 h-4 text-gray-400" />
                <p className="font-semibold text-gray-900">{formatDate(transaction.timestamp)}</p>
              </div>
            </div>
            <div>
              <p className="text-sm text-gray-500">Tipo de Transação</p>
              <p className="font-semibold text-gray-900">{transaction.type}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Status</p>
              <span className={`inline-flex px-3 py-1 rounded-full text-sm font-semibold ${getStatusColor(transaction.status)}`}>
                {transaction.status}
              </span>
            </div>
            <div>
              <p className="text-sm text-gray-500">Confirmações</p>
              <p className="font-semibold text-gray-900">{transaction.confirmations}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Posição no Bloco</p>
              <p className="font-semibold text-gray-900">#{transaction.metadata.position}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Nonce</p>
              <p className="font-mono text-gray-900">{transaction.metadata.nonce}</p>
            </div>
          </div>
        </div>

        {/* Endereços */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center space-x-3 mb-6">
            <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
              <Zap className="w-5 h-5 text-green-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900">Endereços</h3>
          </div>

          <div className="space-y-6">
            <div>
              <p className="text-sm text-gray-500 mb-2">From (Origem)</p>
              <div className="flex items-center justify-between bg-gray-50 rounded-lg p-3">
                <code className="text-sm font-mono text-gray-900 break-all">{transaction.from}</code>
                <button
                  onClick={() => handleCopyHash(transaction.from)}
                  className="ml-2 text-gray-400 hover:text-gray-600"
                >
                  {copiedHash === transaction.from ? (
                    <CheckCircle className="w-4 h-4 text-green-500" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            <div>
              <p className="text-sm text-gray-500 mb-2">To (Destino)</p>
              <div className="flex items-center justify-between bg-gray-50 rounded-lg p-3">
                <code className="text-sm font-mono text-gray-900 break-all">{transaction.to}</code>
                <button
                  onClick={() => handleCopyHash(transaction.to)}
                  className="ml-2 text-gray-400 hover:text-gray-600"
                >
                  {copiedHash === transaction.to ? (
                    <CheckCircle className="w-4 h-4 text-green-500" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            <div>
              <p className="text-sm text-gray-500">Value</p>
              <p className="font-mono text-lg font-bold text-gray-900 mt-1">{transaction.value} ETH</p>
              <p className="text-xs text-gray-500 mt-1">Rede privada sem custos de transação</p>
            </div>
          </div>
        </div>
      </div>

      {/* Dados da Função */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center space-x-3 mb-6">
          <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
            <Database className="w-5 h-5 text-purple-600" />
          </div>
          <h3 className="text-xl font-bold text-gray-900">Dados da Função</h3>
        </div>

        <div className="space-y-4">
          <div>
            <p className="text-sm text-gray-500">Função Chamada</p>
            <code className="text-lg font-mono font-semibold text-purple-600">{transaction.data.function}()</code>
          </div>

          <div className="bg-gray-50 rounded-lg p-4">
            <p className="text-sm font-semibold text-gray-700 mb-3">Parâmetros:</p>
            <div className="space-y-2">
              {Object.entries(transaction.data.parameters).map(([key, value]) => (
                <div key={key} className="flex items-start">
                  <span className="text-sm font-mono text-gray-500 w-32">{key}:</span>
                  <span className="text-sm font-mono text-gray-900 break-all flex-1">{value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Informações do Bloco */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center space-x-3 mb-6">
          <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
            <Hash className="w-5 h-5 text-orange-600" />
          </div>
          <h3 className="text-xl font-bold text-gray-900">Informações do Bloco</h3>
        </div>

        <div className="grid grid-cols-2 gap-6">
          <div>
            <p className="text-sm text-gray-500">Número do Bloco</p>
            <p className="font-mono text-lg font-bold text-gray-900 mt-1">#{transaction.block.number}</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Timestamp</p>
            <p className="font-semibold text-gray-900 mt-1">{formatDate(transaction.block.timestamp)}</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Minerador/Validador</p>
            <p className="font-semibold text-gray-900 mt-1">{transaction.block.miner}</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Transações no Bloco</p>
            <p className="font-semibold text-gray-900 mt-1">{transaction.block.transactionCount}</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Tamanho do Bloco</p>
            <p className="font-semibold text-gray-900 mt-1">{transaction.block.size}</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Dificuldade</p>
            <p className="font-semibold text-gray-900 mt-1">{transaction.block.difficulty}</p>
          </div>
          <div className="col-span-2">
            <p className="text-sm text-gray-500 mb-2">Hash do Bloco</p>
            <div className="flex items-center justify-between bg-gray-50 rounded-lg p-3">
              <code className="text-sm font-mono text-gray-900 break-all">{transaction.block.hash}</code>
              <button
                onClick={() => handleCopyHash(transaction.block.hash)}
                className="ml-2 text-gray-400 hover:text-gray-600"
              >
                {copiedHash === transaction.block.hash ? (
                  <CheckCircle className="w-4 h-4 text-green-500" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Logs de Eventos */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center space-x-3 mb-6">
          <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
            <FileText className="w-5 h-5 text-blue-600" />
          </div>
          <h3 className="text-xl font-bold text-gray-900">Logs de Eventos</h3>
        </div>

        <div className="space-y-4">
          {transaction.logs.map((log, index) => (
            <div key={index} className="bg-gray-50 rounded-lg p-4">
              <div className="flex items-center justify-between mb-3">
                <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-semibold">
                  {log.event}
                </span>
                <code className="text-xs font-mono text-gray-500">{log.address}</code>
              </div>
              
              <div className="space-y-2">
                <div>
                  <p className="text-xs text-gray-500 mb-1">Decoded Data:</p>
                  <div className="bg-white rounded p-3 space-y-1">
                    {Object.entries(log.decoded).map(([key, value]) => (
                      <div key={key} className="flex items-start text-sm">
                        <span className="font-mono text-gray-500 w-24">{key}:</span>
                        <span className="font-mono text-gray-900 break-all flex-1">{value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Validações */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center space-x-3 mb-6">
          <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
            <Shield className="w-5 h-5 text-green-600" />
          </div>
          <h3 className="text-xl font-bold text-gray-900">Validações da Rede</h3>
        </div>

        <div className="space-y-3">
          {transaction.validations.map((validation, index) => (
            <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <CheckSquare className="w-5 h-5 text-green-600" />
                <div>
                  <p className="font-semibold text-gray-900">{validation.validator}</p>
                  <p className="text-sm text-gray-500">{formatDate(validation.timestamp)}</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-semibold">
                  {validation.status}
                </span>
                <button
                  onClick={() => handleCopyHash(validation.signature)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  {copiedHash === validation.signature ? (
                    <CheckCircle className="w-4 h-4 text-green-500" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Input Data */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center space-x-3 mb-4">
          <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
            <Database className="w-5 h-5 text-gray-600" />
          </div>
          <h3 className="text-xl font-bold text-gray-900">Input Data</h3>
        </div>
        <div className="bg-gray-50 rounded-lg p-4">
          <code className="text-xs font-mono text-gray-900 break-all">{transaction.metadata.inputData}</code>
        </div>
      </div>
    </div>
  );
};

export default TransactionDetail;
