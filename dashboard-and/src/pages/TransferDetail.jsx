import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  Copy, 
  CheckCircle, 
  ExternalLink,
  ArrowRightLeft,
  User,
  Car,
  MapPin,
  Building2,
  Calendar,
  CreditCard,
  FileText,
  Hash,
  Shield,
  Clock,
  DollarSign,
  CheckSquare
} from 'lucide-react';

const TransferDetail = () => {
  const { transferId } = useParams();
  const navigate = useNavigate();
  const [copiedHash, setCopiedHash] = useState(null);

  // Mock data
  const transfer = {
    id: transferId,
    txHash: '0xa1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2',
    placa: 'ABC1D23',
    chassi: '9BWZZZ377VT004251',
    renavam: '00123456789',
    tipo: 'Interestadual',
    
    // Dados do veículo
    veiculo: {
      marca: 'Volkswagen',
      modelo: 'Gol',
      versao: '1.0 12V MPI Total Flex',
      anoFabricacao: 2020,
      anoModelo: 2021,
      cor: 'Branco',
      tipo: 'Automóvel',
      combustivel: 'Flex',
      numeroMotor: 'CHY123456',
      categoria: 'Particular'
    },

    // Dados do vendedor
    vendedor: {
      tipo: 'Pessoa Física',
      nome: 'João Silva Santos',
      cpf: '123.456.789-00',
      rg: '12.345.678-9',
      dataNascimento: '1985-05-15',
      email: 'joao.silva@email.com',
      telefone: '(11) 98765-4321',
      endereco: {
        logradouro: 'Rua das Flores, 123',
        complemento: 'Apto 45',
        bairro: 'Centro',
        cidade: 'São Paulo',
        uf: 'SP',
        cep: '01234-567'
      },
      dataPropriedade: '2021-01-15',
      motivoVenda: 'Troca de veículo'
    },

    // Dados do comprador
    comprador: {
      tipo: 'Pessoa Física',
      nome: 'Maria Oliveira Costa',
      cpf: '987.654.321-00',
      rg: '98.765.432-1',
      dataNascimento: '1990-08-20',
      email: 'maria.costa@email.com',
      telefone: '(21) 91234-5678',
      endereco: {
        logradouro: 'Avenida Brasil, 456',
        complemento: 'Casa',
        bairro: 'Copacabana',
        cidade: 'Rio de Janeiro',
        uf: 'RJ',
        cep: '22070-001'
      },
      finalidade: 'Uso próprio'
    },

    // Dados da transferência
    transferencia: {
      dataTransferencia: '2025-10-05T14:30:00Z',
      valor: 45000.00,
      formaPagamento: 'Transferência Bancária',
      parcelado: false,
      detranOrigem: 'DETRAN-SP',
      detranDestino: 'DETRAN-RJ',
      protocoloOrigem: 'PROT-SP-2025-001234',
      protocoloDestino: 'PROT-RJ-2025-005678',
      taxas: {
        transferencia: 250.00,
        vistoria: 150.00,
        emplacamento: 300.00,
        total: 700.00
      }
    },

    // Blockchain
    blockchain: {
      txHash: '0xa1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2',
      blockNumber: 1234580,
      timestamp: '2025-10-05T14:30:25Z',
      confirmations: 856,
      contractAddress: '0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb',
      status: 'Confirmada'
    },

    // Documentos
    documentos: [
      {
        tipo: 'Contrato de Compra e Venda',
        numero: 'CCV-2025-001234',
        data: '2025-10-05T10:00:00Z',
        hash: '0xabc123def456abc123def456abc123def456abc1',
        assinadoPor: ['Vendedor', 'Comprador'],
        status: 'Assinado'
      },
      {
        tipo: 'Certificado de Registro e Licenciamento (CRLV)',
        numero: 'CRLV-SP-123456789',
        data: '2025-10-05T11:00:00Z',
        hash: '0xdef456abc123def456abc123def456abc123def4',
        assinadoPor: ['DETRAN-SP'],
        status: 'Emitido'
      },
      {
        tipo: 'Comprovante de Vistoria',
        numero: 'VIST-RJ-987654321',
        data: '2025-10-05T12:00:00Z',
        hash: '0x123abc456def123abc456def123abc456def123a',
        assinadoPor: ['DETRAN-RJ'],
        status: 'Aprovado'
      },
      {
        tipo: 'Comprovante de Pagamento de Taxas',
        numero: 'PAG-2025-556677',
        data: '2025-10-05T13:00:00Z',
        hash: '0x456def123abc456def123abc456def123abc456d',
        assinadoPor: ['Sistema Bancário'],
        status: 'Confirmado'
      }
    ],

    // Histórico
    historico: [
      {
        etapa: 'Solicitação de Transferência',
        descricao: 'Vendedor iniciou processo de transferência no DETRAN-SP',
        data: '2025-10-05T09:00:00Z',
        responsavel: 'DETRAN-SP',
        status: 'Concluído'
      },
      {
        etapa: 'Validação de Documentos',
        descricao: 'Documentos do vendedor e comprador validados',
        data: '2025-10-05T09:30:00Z',
        responsavel: 'DETRAN-SP',
        status: 'Concluído'
      },
      {
        etapa: 'Assinatura do Contrato',
        descricao: 'Contrato de compra e venda assinado digitalmente',
        data: '2025-10-05T10:00:00Z',
        responsavel: 'Vendedor e Comprador',
        status: 'Concluído'
      },
      {
        etapa: 'Vistoria Veicular',
        descricao: 'Vistoria realizada no DETRAN-RJ',
        data: '2025-10-05T12:00:00Z',
        responsavel: 'DETRAN-RJ',
        status: 'Concluído'
      },
      {
        etapa: 'Pagamento de Taxas',
        descricao: 'Taxas de transferência, vistoria e emplacamento pagas',
        data: '2025-10-05T13:00:00Z',
        responsavel: 'Comprador',
        status: 'Concluído'
      },
      {
        etapa: 'Registro na Blockchain',
        descricao: 'Transferência registrada na rede blockchain AND',
        data: '2025-10-05T14:30:00Z',
        responsavel: 'Sistema AND',
        status: 'Concluído'
      },
      {
        etapa: 'Validação SENATRAN',
        descricao: 'Transferência validada pela SENATRAN',
        data: '2025-10-05T14:32:00Z',
        responsavel: 'SENATRAN',
        status: 'Concluído'
      },
      {
        etapa: 'Atualização RENAVAM',
        descricao: 'Dados atualizados no sistema nacional RENAVAM',
        data: '2025-10-05T14:35:00Z',
        responsavel: 'DENATRAN',
        status: 'Concluído'
      },
      {
        etapa: 'Emissão de Novo CRLV',
        descricao: 'Novo CRLV emitido em nome do comprador',
        data: '2025-10-05T15:00:00Z',
        responsavel: 'DETRAN-RJ',
        status: 'Concluído'
      }
    ],

    // Validações
    validacoes: [
      {
        orgao: 'DETRAN-SP',
        tipo: 'Validação de Origem',
        status: 'Aprovado',
        data: '2025-10-05T14:30:26Z',
        observacao: 'Veículo sem pendências no estado de origem'
      },
      {
        orgao: 'DETRAN-RJ',
        tipo: 'Validação de Destino',
        status: 'Aprovado',
        data: '2025-10-05T14:30:28Z',
        observacao: 'Comprador apto para registro'
      },
      {
        orgao: 'SENATRAN',
        tipo: 'Validação Nacional',
        status: 'Aprovado',
        data: '2025-10-05T14:32:00Z',
        observacao: 'Transferência em conformidade com normas nacionais'
      },
      {
        orgao: 'DENATRAN',
        tipo: 'Atualização RENAVAM',
        status: 'Aprovado',
        data: '2025-10-05T14:35:00Z',
        observacao: 'Base nacional atualizada com sucesso'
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

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(value);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <button
            onClick={() => navigate('/transfers')}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-gray-600" />
          </button>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Detalhes da Transferência</h1>
            <p className="text-gray-600 mt-1">Informações completas da transferência de propriedade</p>
          </div>
        </div>
        <span className={`px-4 py-2 rounded-lg font-semibold ${
          transfer.tipo === 'Estadual' ? 'bg-green-100 text-green-700' : 'bg-purple-100 text-purple-700'
        }`}>
          {transfer.tipo}
        </span>
      </div>

      {/* Main Info Card */}
      <div className="bg-gradient-to-br from-indigo-600 to-indigo-800 rounded-xl shadow-lg p-8 text-white">
        <div className="flex items-start justify-between mb-6">
          <div className="flex items-center space-x-4">
            <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
              <ArrowRightLeft className="w-8 h-8 text-white" />
            </div>
            <div>
              <h2 className="text-4xl font-bold">{transfer.placa}</h2>
              <p className="text-indigo-100 mt-2 text-lg">
                {transfer.veiculo.marca} {transfer.veiculo.modelo} {transfer.veiculo.anoModelo}
              </p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-indigo-100 text-sm">Valor da Transferência</p>
            <p className="text-3xl font-bold mt-1">{formatCurrency(transfer.transferencia.valor)}</p>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6 pt-6 border-t border-white/20">
          <div>
            <p className="text-indigo-100 text-sm">Origem</p>
            <p className="font-semibold mt-1">{transfer.transferencia.detranOrigem}</p>
          </div>
          <div>
            <p className="text-indigo-100 text-sm">Destino</p>
            <p className="font-semibold mt-1">{transfer.transferencia.detranDestino}</p>
          </div>
          <div>
            <p className="text-indigo-100 text-sm">Data</p>
            <p className="font-semibold mt-1">{formatDate(transfer.transferencia.dataTransferencia)}</p>
          </div>
          <div>
            <p className="text-indigo-100 text-sm">Status</p>
            <p className="font-semibold mt-1">{transfer.blockchain.status}</p>
          </div>
        </div>
      </div>

      {/* Fluxo da Transferência */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-6">Fluxo da Transferência</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Vendedor */}
          <div className="bg-red-50 rounded-xl p-6">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                <User className="w-6 h-6 text-red-600" />
              </div>
              <div>
                <p className="text-sm font-semibold text-red-600 uppercase">Vendedor</p>
                <p className="text-xs text-red-500">Origem</p>
              </div>
            </div>
            <div className="space-y-2">
              <p className="font-bold text-gray-900">{transfer.vendedor.nome}</p>
              <p className="text-sm text-gray-600">CPF: {transfer.vendedor.cpf}</p>
              <p className="text-sm text-gray-600">{transfer.vendedor.endereco.cidade} - {transfer.vendedor.endereco.uf}</p>
              <p className="text-xs text-gray-500 mt-3">Proprietário desde {new Date(transfer.vendedor.dataPropriedade).toLocaleDateString('pt-BR')}</p>
            </div>
          </div>

          {/* Arrow */}
          <div className="flex items-center justify-center">
            <div className="text-center">
              <ArrowRightLeft className="w-12 h-12 text-gray-400 mx-auto mb-2" />
              <p className="text-sm font-semibold text-gray-600">Transferência</p>
              <p className="text-xs text-gray-500">{transfer.tipo}</p>
            </div>
          </div>

          {/* Comprador */}
          <div className="bg-green-50 rounded-xl p-6">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <User className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <p className="text-sm font-semibold text-green-600 uppercase">Comprador</p>
                <p className="text-xs text-green-500">Destino</p>
              </div>
            </div>
            <div className="space-y-2">
              <p className="font-bold text-gray-900">{transfer.comprador.nome}</p>
              <p className="text-sm text-gray-600">CPF: {transfer.comprador.cpf}</p>
              <p className="text-sm text-gray-600">{transfer.comprador.endereco.cidade} - {transfer.comprador.endereco.uf}</p>
              <p className="text-xs text-gray-500 mt-3">Finalidade: {transfer.comprador.finalidade}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Grid de Informações */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Dados do Veículo */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center space-x-3 mb-6">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
              <Car className="w-5 h-5 text-blue-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900">Dados do Veículo</h3>
          </div>

          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <p className="text-sm text-gray-500">Placa</p>
                <p className="font-bold text-gray-900">{transfer.placa}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">RENAVAM</p>
                <p className="font-mono text-sm text-gray-900">{transfer.renavam}</p>
              </div>
              <div className="col-span-2">
                <p className="text-sm text-gray-500">Chassi</p>
                <p className="font-mono text-sm text-gray-900">{transfer.chassi}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Marca/Modelo</p>
                <p className="font-semibold text-gray-900">{transfer.veiculo.marca} {transfer.veiculo.modelo}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Ano</p>
                <p className="font-semibold text-gray-900">{transfer.veiculo.anoFabricacao}/{transfer.veiculo.anoModelo}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Cor</p>
                <p className="font-semibold text-gray-900">{transfer.veiculo.cor}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Combustível</p>
                <p className="font-semibold text-gray-900">{transfer.veiculo.combustivel}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Dados Financeiros */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center space-x-3 mb-6">
            <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
              <DollarSign className="w-5 h-5 text-green-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900">Dados Financeiros</h3>
          </div>

          <div className="space-y-4">
            <div>
              <p className="text-sm text-gray-500">Valor do Veículo</p>
              <p className="text-2xl font-bold text-gray-900">{formatCurrency(transfer.transferencia.valor)}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Forma de Pagamento</p>
              <p className="font-semibold text-gray-900">{transfer.transferencia.formaPagamento}</p>
            </div>
            
            <div className="pt-4 border-t border-gray-200">
              <p className="text-sm font-semibold text-gray-700 mb-3">Taxas</p>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Taxa de Transferência</span>
                  <span className="font-semibold text-gray-900">{formatCurrency(transfer.transferencia.taxas.transferencia)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Vistoria</span>
                  <span className="font-semibold text-gray-900">{formatCurrency(transfer.transferencia.taxas.vistoria)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Emplacamento</span>
                  <span className="font-semibold text-gray-900">{formatCurrency(transfer.transferencia.taxas.emplacamento)}</span>
                </div>
                <div className="flex justify-between text-sm pt-2 border-t border-gray-200">
                  <span className="font-semibold text-gray-900">Total de Taxas</span>
                  <span className="font-bold text-gray-900">{formatCurrency(transfer.transferencia.taxas.total)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Dados do Vendedor Completos */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center space-x-3 mb-6">
            <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
              <User className="w-5 h-5 text-red-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900">Dados do Vendedor</h3>
          </div>

          <div className="space-y-3">
            <div>
              <p className="text-sm text-gray-500">Nome Completo</p>
              <p className="font-semibold text-gray-900">{transfer.vendedor.nome}</p>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <p className="text-sm text-gray-500">CPF</p>
                <p className="font-mono text-sm text-gray-900">{transfer.vendedor.cpf}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">RG</p>
                <p className="font-mono text-sm text-gray-900">{transfer.vendedor.rg}</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <p className="text-sm text-gray-500">Email</p>
                <p className="text-sm text-gray-900">{transfer.vendedor.email}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Telefone</p>
                <p className="text-sm text-gray-900">{transfer.vendedor.telefone}</p>
              </div>
            </div>
            <div className="pt-3 border-t border-gray-200">
              <p className="text-sm font-semibold text-gray-700 mb-2">Endereço</p>
              <p className="text-sm text-gray-900">{transfer.vendedor.endereco.logradouro}</p>
              <p className="text-sm text-gray-900">{transfer.vendedor.endereco.bairro}</p>
              <p className="text-sm text-gray-900">{transfer.vendedor.endereco.cidade} - {transfer.vendedor.endereco.uf}</p>
              <p className="text-sm text-gray-900">CEP: {transfer.vendedor.endereco.cep}</p>
            </div>
          </div>
        </div>

        {/* Dados do Comprador Completos */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center space-x-3 mb-6">
            <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
              <User className="w-5 h-5 text-green-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900">Dados do Comprador</h3>
          </div>

          <div className="space-y-3">
            <div>
              <p className="text-sm text-gray-500">Nome Completo</p>
              <p className="font-semibold text-gray-900">{transfer.comprador.nome}</p>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <p className="text-sm text-gray-500">CPF</p>
                <p className="font-mono text-sm text-gray-900">{transfer.comprador.cpf}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">RG</p>
                <p className="font-mono text-sm text-gray-900">{transfer.comprador.rg}</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <p className="text-sm text-gray-500">Email</p>
                <p className="text-sm text-gray-900">{transfer.comprador.email}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Telefone</p>
                <p className="text-sm text-gray-900">{transfer.comprador.telefone}</p>
              </div>
            </div>
            <div className="pt-3 border-t border-gray-200">
              <p className="text-sm font-semibold text-gray-700 mb-2">Endereço</p>
              <p className="text-sm text-gray-900">{transfer.comprador.endereco.logradouro}</p>
              <p className="text-sm text-gray-900">{transfer.comprador.endereco.bairro}</p>
              <p className="text-sm text-gray-900">{transfer.comprador.endereco.cidade} - {transfer.comprador.endereco.uf}</p>
              <p className="text-sm text-gray-900">CEP: {transfer.comprador.endereco.cep}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Blockchain Info */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center space-x-3 mb-6">
          <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
            <Shield className="w-5 h-5 text-purple-600" />
          </div>
          <h3 className="text-xl font-bold text-gray-900">Informações da Blockchain</h3>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div>
            <p className="text-sm text-gray-500">Bloco</p>
            <p className="font-mono text-lg font-bold text-gray-900">#{transfer.blockchain.blockNumber}</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Confirmações</p>
            <p className="font-bold text-gray-900">{transfer.blockchain.confirmations}</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Timestamp</p>
            <p className="text-sm font-semibold text-gray-900">{formatDate(transfer.blockchain.timestamp)}</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Status</p>
            <span className="inline-flex px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-semibold">
              {transfer.blockchain.status}
            </span>
          </div>
        </div>

        <div className="mt-6 pt-6 border-t border-gray-200">
          <p className="text-sm text-gray-500 mb-2">Transaction Hash</p>
          <div className="flex items-center justify-between bg-gray-50 rounded-lg p-4">
            <code className="text-sm font-mono text-gray-900 break-all">{transfer.blockchain.txHash}</code>
            <button
              onClick={() => handleCopyHash(transfer.blockchain.txHash)}
              className="ml-4 text-gray-400 hover:text-gray-600"
            >
              {copiedHash === transfer.blockchain.txHash ? (
                <CheckCircle className="w-5 h-5 text-green-500" />
              ) : (
                <Copy className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Documentos */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center space-x-3 mb-6">
          <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
            <FileText className="w-5 h-5 text-orange-600" />
          </div>
          <h3 className="text-xl font-bold text-gray-900">Documentos da Transferência</h3>
        </div>

        <div className="space-y-3">
          {transfer.documentos.map((doc, index) => (
            <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center space-x-3 flex-1">
                <FileText className="w-5 h-5 text-gray-400" />
                <div className="flex-1">
                  <p className="font-semibold text-gray-900">{doc.tipo}</p>
                  <p className="text-sm text-gray-500">
                    {doc.numero} • {formatDate(doc.data)} • Assinado por: {doc.assinadoPor.join(', ')}
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                  doc.status === 'Assinado' || doc.status === 'Emitido' || doc.status === 'Aprovado' || doc.status === 'Confirmado'
                    ? 'bg-green-100 text-green-700'
                    : 'bg-yellow-100 text-yellow-700'
                }`}>
                  {doc.status}
                </span>
                <button
                  onClick={() => handleCopyHash(doc.hash)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  {copiedHash === doc.hash ? (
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

      {/* Validações */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center space-x-3 mb-6">
          <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
            <CheckSquare className="w-5 h-5 text-green-600" />
          </div>
          <h3 className="text-xl font-bold text-gray-900">Validações</h3>
        </div>

        <div className="space-y-3">
          {transfer.validacoes.map((validacao, index) => (
            <div key={index} className="p-4 bg-gray-50 rounded-lg">
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-3">
                  <Building2 className="w-5 h-5 text-blue-600 mt-1" />
                  <div>
                    <p className="font-semibold text-gray-900">{validacao.orgao}</p>
                    <p className="text-sm text-gray-600">{validacao.tipo}</p>
                    <p className="text-xs text-gray-500 mt-1">{formatDate(validacao.data)}</p>
                    <p className="text-sm text-gray-700 mt-2">{validacao.observacao}</p>
                  </div>
                </div>
                <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-semibold">
                  {validacao.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Histórico */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center space-x-3 mb-6">
          <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
            <Clock className="w-5 h-5 text-blue-600" />
          </div>
          <h3 className="text-xl font-bold text-gray-900">Histórico da Transferência</h3>
        </div>

        <div className="space-y-4">
          {transfer.historico.map((item, index) => (
            <div key={index} className="relative pl-8 pb-6 border-l-2 border-blue-200 last:border-l-0 last:pb-0">
              <div className={`absolute left-0 top-0 -translate-x-1/2 w-4 h-4 rounded-full ${
                item.status === 'Concluído' ? 'bg-green-500' : 'bg-yellow-500'
              }`}></div>
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="flex items-start justify-between">
                  <div>
                    <h4 className="font-semibold text-gray-900">{item.etapa}</h4>
                    <p className="text-sm text-gray-600 mt-1">{item.descricao}</p>
                    <div className="flex items-center space-x-4 mt-3 text-xs text-gray-500">
                      <span className="flex items-center">
                        <Calendar className="w-3 h-3 mr-1" />
                        {formatDate(item.data)}
                      </span>
                      <span className="flex items-center">
                        <Building2 className="w-3 h-3 mr-1" />
                        {item.responsavel}
                      </span>
                    </div>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    item.status === 'Concluído' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                  }`}>
                    {item.status}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TransferDetail;
