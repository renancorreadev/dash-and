import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  Copy, 
  CheckCircle, 
  ExternalLink, 
  Car,
  Calendar,
  MapPin,
  Building2,
  Hash,
  FileText,
  Shield,
  Clock,
  User,
  CreditCard,
  Palette,
  Gauge,
  Fuel,
  Settings
} from 'lucide-react';

const TokenDetail = () => {
  const { tokenId } = useParams();
  const navigate = useNavigate();
  const [copiedHash, setCopiedHash] = useState(null);

  // Mock data - em produção viria de uma API
  const token = {
    id: tokenId,
    tokenId: 'NFT-VEH-00001',
    placa: 'ABC1D23',
    chassi: '9BWZZZ377VT004251',
    renavam: '00123456789',
    txHash: '0xa1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2',
    blockNumber: 1234567,
    timestamp: '2025-01-15T10:30:00Z',
    detran: 'DETRAN-SP',
    status: 'Ativo',
    
    // Dados do veículo
    veiculo: {
      marca: 'Volkswagen',
      modelo: 'Gol',
      versao: '1.0 12V MPI Total Flex',
      anoFabricacao: 2020,
      anoModelo: 2021,
      cor: 'Branco',
      tipo: 'Automóvel',
      categoria: 'Particular',
      especie: 'Passageiro',
      combustivel: 'Flex (Gasolina/Etanol)',
      potencia: '80 cv',
      cilindradas: '999 cm³',
      capacidadePassageiros: 5,
      numeroMotor: 'CHY123456',
      numeroCambio: 'GBX789012',
      eixos: 2,
      carroceria: 'Hatchback',
      nacionalidade: 'Nacional',
      procedencia: 'Nacional'
    },

    // Dados do proprietário
    proprietario: {
      tipo: 'Pessoa Física',
      nome: 'João Silva Santos',
      cpf: '123.456.789-00',
      endereco: {
        logradouro: 'Rua das Flores, 123',
        bairro: 'Centro',
        cidade: 'São Paulo',
        uf: 'SP',
        cep: '01234-567'
      },
      dataAquisicao: '2025-01-15T10:30:00Z'
    },

    // Dados de emplacamento
    emplacamento: {
      dataEmplacamento: '2025-01-15T10:30:00Z',
      municipio: 'São Paulo',
      uf: 'SP',
      categoria: 'Particular',
      restricoes: []
    },

    // Dados do NFT
    nft: {
      contractAddress: '0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb',
      tokenStandard: 'ERC-721',
      blockchain: 'Hyperledger Besu',
      network: 'AND Private Network',
      mintedBy: '0x5B38Da6a701c568545dCfcB03FcB875f56beddC4',
      mintedAt: '2025-01-15T10:30:00Z',
      metadataURI: 'ipfs://QmX8j9Kc3L2nP5vR7tY1mW9sH4fG6dA8bC0eF2gH3iJ4kL5'
    },

    // Histórico
    historico: [
      {
        tipo: 'Emissão de NFT',
        descricao: 'Token NFT criado no primeiro emplacamento',
        data: '2025-01-15T10:30:00Z',
        txHash: '0xa1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0',
        bloco: 1234567,
        detran: 'DETRAN-SP'
      },
      {
        tipo: 'Validação SENATRAN',
        descricao: 'Dados validados pela Secretaria Nacional de Trânsito',
        data: '2025-01-15T10:32:00Z',
        txHash: '0xb2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1',
        bloco: 1234568,
        detran: 'SENATRAN'
      },
      {
        tipo: 'Registro DENATRAN',
        descricao: 'Veículo registrado no sistema nacional',
        data: '2025-01-15T10:35:00Z',
        txHash: '0xc3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2',
        bloco: 1234569,
        detran: 'DENATRAN'
      }
    ],

    // Documentação
    documentos: [
      {
        tipo: 'Nota Fiscal',
        numero: 'NF-123456',
        data: '2025-01-10T14:00:00Z',
        hash: '0xd4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3'
      },
      {
        tipo: 'Certificado de Origem',
        numero: 'CO-789012',
        data: '2025-01-10T14:00:00Z',
        hash: '0xe5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4'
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

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <button
            onClick={() => navigate('/tokens')}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-gray-600" />
          </button>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Detalhes do Token NFT</h1>
            <p className="text-gray-600 mt-1">Informações completas do veículo tokenizado</p>
          </div>
        </div>
        <span className="px-4 py-2 bg-green-100 text-green-700 rounded-lg font-semibold">
          {token.status}
        </span>
      </div>

      {/* Main Info Card */}
      <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-xl shadow-lg p-8 text-white">
        <div className="flex items-start justify-between">
          <div className="flex items-center space-x-4">
            <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
              <Car className="w-8 h-8 text-white" />
            </div>
            <div>
              <h2 className="text-4xl font-bold">{token.placa}</h2>
              <p className="text-blue-100 mt-2 text-lg">
                {token.veiculo.marca} {token.veiculo.modelo} {token.veiculo.anoModelo}
              </p>
              <p className="text-blue-200 text-sm mt-1">Token ID: {token.tokenId}</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-blue-100 text-sm">DETRAN</p>
            <p className="text-2xl font-bold mt-1">{token.detran}</p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-6 mt-8 pt-6 border-t border-white/20">
          <div>
            <p className="text-blue-100 text-sm">Chassi</p>
            <p className="font-mono font-semibold mt-1">{token.chassi}</p>
          </div>
          <div>
            <p className="text-blue-100 text-sm">RENAVAM</p>
            <p className="font-mono font-semibold mt-1">{token.renavam}</p>
          </div>
          <div>
            <p className="text-blue-100 text-sm">Bloco</p>
            <p className="font-mono font-semibold mt-1">#{token.blockNumber}</p>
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

          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-500">Marca</p>
                <p className="font-semibold text-gray-900">{token.veiculo.marca}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Modelo</p>
                <p className="font-semibold text-gray-900">{token.veiculo.modelo}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Versão</p>
                <p className="font-semibold text-gray-900">{token.veiculo.versao}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Cor</p>
                <div className="flex items-center space-x-2">
                  <Palette className="w-4 h-4 text-gray-400" />
                  <p className="font-semibold text-gray-900">{token.veiculo.cor}</p>
                </div>
              </div>
              <div>
                <p className="text-sm text-gray-500">Ano Fabricação</p>
                <p className="font-semibold text-gray-900">{token.veiculo.anoFabricacao}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Ano Modelo</p>
                <p className="font-semibold text-gray-900">{token.veiculo.anoModelo}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Tipo</p>
                <p className="font-semibold text-gray-900">{token.veiculo.tipo}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Categoria</p>
                <p className="font-semibold text-gray-900">{token.veiculo.categoria}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Combustível</p>
                <div className="flex items-center space-x-2">
                  <Fuel className="w-4 h-4 text-gray-400" />
                  <p className="font-semibold text-gray-900">{token.veiculo.combustivel}</p>
                </div>
              </div>
              <div>
                <p className="text-sm text-gray-500">Potência</p>
                <div className="flex items-center space-x-2">
                  <Gauge className="w-4 h-4 text-gray-400" />
                  <p className="font-semibold text-gray-900">{token.veiculo.potencia}</p>
                </div>
              </div>
              <div>
                <p className="text-sm text-gray-500">Cilindradas</p>
                <p className="font-semibold text-gray-900">{token.veiculo.cilindradas}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Passageiros</p>
                <p className="font-semibold text-gray-900">{token.veiculo.capacidadePassageiros}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Número do Motor</p>
                <p className="font-mono text-sm text-gray-900">{token.veiculo.numeroMotor}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Número do Câmbio</p>
                <p className="font-mono text-sm text-gray-900">{token.veiculo.numeroCambio}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Carroceria</p>
                <p className="font-semibold text-gray-900">{token.veiculo.carroceria}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Procedência</p>
                <p className="font-semibold text-gray-900">{token.veiculo.procedencia}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Dados do Proprietário */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center space-x-3 mb-6">
            <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
              <User className="w-5 h-5 text-green-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900">Proprietário</h3>
          </div>

          <div className="space-y-4">
            <div>
              <p className="text-sm text-gray-500">Tipo</p>
              <p className="font-semibold text-gray-900">{token.proprietario.tipo}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Nome</p>
              <p className="font-semibold text-gray-900">{token.proprietario.nome}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">CPF</p>
              <div className="flex items-center space-x-2">
                <CreditCard className="w-4 h-4 text-gray-400" />
                <p className="font-mono text-gray-900">{token.proprietario.cpf}</p>
              </div>
            </div>
            <div>
              <p className="text-sm text-gray-500">Data de Aquisição</p>
              <div className="flex items-center space-x-2">
                <Calendar className="w-4 h-4 text-gray-400" />
                <p className="font-semibold text-gray-900">{formatDate(token.proprietario.dataAquisicao)}</p>
              </div>
            </div>
            <div className="pt-4 border-t border-gray-200">
              <p className="text-sm font-semibold text-gray-700 mb-3">Endereço</p>
              <div className="space-y-2">
                <p className="text-sm text-gray-900">{token.proprietario.endereco.logradouro}</p>
                <p className="text-sm text-gray-900">{token.proprietario.endereco.bairro}</p>
                <p className="text-sm text-gray-900">
                  {token.proprietario.endereco.cidade} - {token.proprietario.endereco.uf}
                </p>
                <p className="text-sm text-gray-900">CEP: {token.proprietario.endereco.cep}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Dados de Emplacamento */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center space-x-3 mb-6">
            <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
              <MapPin className="w-5 h-5 text-purple-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900">Emplacamento</h3>
          </div>

          <div className="space-y-4">
            <div>
              <p className="text-sm text-gray-500">Data de Emplacamento</p>
              <div className="flex items-center space-x-2">
                <Calendar className="w-4 h-4 text-gray-400" />
                <p className="font-semibold text-gray-900">{formatDate(token.emplacamento.dataEmplacamento)}</p>
              </div>
            </div>
            <div>
              <p className="text-sm text-gray-500">Município</p>
              <p className="font-semibold text-gray-900">{token.emplacamento.municipio}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">UF</p>
              <p className="font-semibold text-gray-900">{token.emplacamento.uf}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Categoria</p>
              <p className="font-semibold text-gray-900">{token.emplacamento.categoria}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Restrições</p>
              {token.emplacamento.restricoes.length > 0 ? (
                <ul className="list-disc list-inside text-sm text-gray-900">
                  {token.emplacamento.restricoes.map((r, i) => (
                    <li key={i}>{r}</li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-green-600 font-semibold">Sem restrições</p>
              )}
            </div>
          </div>
        </div>

        {/* Dados do NFT */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center space-x-3 mb-6">
            <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
              <Shield className="w-5 h-5 text-orange-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900">Dados do NFT</h3>
          </div>

          <div className="space-y-4">
            <div>
              <p className="text-sm text-gray-500">Contract Address</p>
              <div className="flex items-center space-x-2">
                <code className="text-xs font-mono text-gray-900 break-all">{token.nft.contractAddress}</code>
                <button
                  onClick={() => handleCopyHash(token.nft.contractAddress)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  {copiedHash === token.nft.contractAddress ? (
                    <CheckCircle className="w-4 h-4 text-green-500" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>
            <div>
              <p className="text-sm text-gray-500">Token Standard</p>
              <p className="font-semibold text-gray-900">{token.nft.tokenStandard}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Blockchain</p>
              <p className="font-semibold text-gray-900">{token.nft.blockchain}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Network</p>
              <p className="font-semibold text-gray-900">{token.nft.network}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Minted By</p>
              <div className="flex items-center space-x-2">
                <code className="text-xs font-mono text-gray-900 break-all">{token.nft.mintedBy}</code>
                <button
                  onClick={() => handleCopyHash(token.nft.mintedBy)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  {copiedHash === token.nft.mintedBy ? (
                    <CheckCircle className="w-4 h-4 text-green-500" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>
            <div>
              <p className="text-sm text-gray-500">Minted At</p>
              <div className="flex items-center space-x-2">
                <Clock className="w-4 h-4 text-gray-400" />
                <p className="font-semibold text-gray-900">{formatDate(token.nft.mintedAt)}</p>
              </div>
            </div>
            <div>
              <p className="text-sm text-gray-500">Metadata URI</p>
              <div className="flex items-center space-x-2">
                <code className="text-xs font-mono text-gray-900 break-all">{token.nft.metadataURI}</code>
                <button className="text-blue-600 hover:text-blue-800">
                  <ExternalLink className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Transaction Hash */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center space-x-3 mb-4">
          <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
            <Hash className="w-5 h-5 text-blue-600" />
          </div>
          <h3 className="text-xl font-bold text-gray-900">Hash da Transação</h3>
        </div>
        <div className="flex items-center justify-between bg-gray-50 rounded-lg p-4">
          <code className="text-sm font-mono text-gray-900 break-all">{token.txHash}</code>
          <button
            onClick={() => handleCopyHash(token.txHash)}
            className="ml-4 text-gray-400 hover:text-gray-600"
          >
            {copiedHash === token.txHash ? (
              <CheckCircle className="w-5 h-5 text-green-500" />
            ) : (
              <Copy className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {/* Documentos */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center space-x-3 mb-6">
          <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
            <FileText className="w-5 h-5 text-green-600" />
          </div>
          <h3 className="text-xl font-bold text-gray-900">Documentos Registrados</h3>
        </div>

        <div className="space-y-3">
          {token.documentos.map((doc, index) => (
            <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <FileText className="w-5 h-5 text-gray-400" />
                <div>
                  <p className="font-semibold text-gray-900">{doc.tipo}</p>
                  <p className="text-sm text-gray-500">Número: {doc.numero} • {formatDate(doc.data)}</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <code className="text-xs font-mono text-gray-600">
                  {doc.hash.substring(0, 10)}...{doc.hash.substring(doc.hash.length - 8)}
                </code>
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

      {/* Histórico */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center space-x-3 mb-6">
          <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
            <Clock className="w-5 h-5 text-purple-600" />
          </div>
          <h3 className="text-xl font-bold text-gray-900">Histórico de Transações</h3>
        </div>

        <div className="space-y-4">
          {token.historico.map((item, index) => (
            <div key={index} className="relative pl-8 pb-6 border-l-2 border-blue-200 last:border-l-0 last:pb-0">
              <div className="absolute left-0 top-0 -translate-x-1/2 w-4 h-4 bg-blue-600 rounded-full"></div>
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="flex items-start justify-between">
                  <div>
                    <h4 className="font-semibold text-gray-900">{item.tipo}</h4>
                    <p className="text-sm text-gray-600 mt-1">{item.descricao}</p>
                    <div className="flex items-center space-x-4 mt-3 text-xs text-gray-500">
                      <span className="flex items-center">
                        <Calendar className="w-3 h-3 mr-1" />
                        {formatDate(item.data)}
                      </span>
                      <span className="flex items-center">
                        <Building2 className="w-3 h-3 mr-1" />
                        {item.detran}
                      </span>
                      <span className="flex items-center">
                        <Hash className="w-3 h-3 mr-1" />
                        Bloco #{item.bloco}
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={() => handleCopyHash(item.txHash)}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    {copiedHash === item.txHash ? (
                      <CheckCircle className="w-4 h-4 text-green-500" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>
                <code className="text-xs font-mono text-gray-600 mt-2 block">
                  {item.txHash}
                </code>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TokenDetail;
