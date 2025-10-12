import { useState, useEffect } from 'react';
import { Search, Plus, Edit, Trash2, Building2, Building, Landmark, Check, X, Save } from 'lucide-react';

const Participants = () => {
  const [participants, setParticipants] = useState([
    {
      id: 1,
      nome: 'Departamento Estadual de Trânsito de São Paulo',
      sigla: 'DETRAN-SP',
      tipo: 'DETRAN',
      esfera: 'Estadual',
      uf: 'SP',
      cnpj: '62.823.257/0001-09',
      email: 'contato@detran.sp.gov.br',
      telefone: '(11) 3311-5555',
      responsavel: 'João Silva',
      status: 'Ativo',
      dataCadastro: '2024-01-15T10:00:00Z'
    },
    {
      id: 2,
      nome: 'Departamento Estadual de Trânsito do Rio de Janeiro',
      sigla: 'DETRAN-RJ',
      tipo: 'DETRAN',
      esfera: 'Estadual',
      uf: 'RJ',
      cnpj: '42.498.600/0001-70',
      email: 'contato@detran.rj.gov.br',
      telefone: '(21) 2333-4444',
      responsavel: 'Maria Santos',
      status: 'Ativo',
      dataCadastro: '2024-01-20T14:30:00Z'
    },
    {
      id: 3,
      nome: 'Banco do Brasil S.A.',
      sigla: 'BB',
      tipo: 'BANCO',
      esfera: 'Federal',
      uf: 'DF',
      cnpj: '00.000.000/0001-91',
      email: 'institucional@bb.com.br',
      telefone: '(61) 3493-9000',
      responsavel: 'Carlos Oliveira',
      status: 'Ativo',
      dataCadastro: '2024-02-10T09:00:00Z'
    },
    {
      id: 4,
      nome: 'Caixa Econômica Federal',
      sigla: 'CEF',
      tipo: 'BANCO',
      esfera: 'Federal',
      uf: 'DF',
      cnpj: '00.360.305/0001-04',
      email: 'contato@caixa.gov.br',
      telefone: '(61) 3206-9999',
      responsavel: 'Ana Paula',
      status: 'Ativo',
      dataCadastro: '2024-02-15T11:00:00Z'
    },
    {
      id: 5,
      nome: 'Secretaria Nacional de Trânsito',
      sigla: 'SENATRAN',
      tipo: 'OUTRO_ORGAO',
      esfera: 'Federal',
      uf: 'DF',
      cnpj: '00.394.544/0058-81',
      email: 'senatran@infraestrutura.gov.br',
      telefone: '(61) 2029-7000',
      responsavel: 'Pedro Costa',
      status: 'Ativo',
      dataCadastro: '2024-01-10T08:00:00Z'
    },
    {
      id: 6,
      nome: 'Departamento Estadual de Trânsito de Minas Gerais',
      sigla: 'DETRAN-MG',
      tipo: 'DETRAN',
      esfera: 'Estadual',
      uf: 'MG',
      cnpj: '17.115.791/0001-50',
      email: 'contato@detran.mg.gov.br',
      telefone: '(31) 3379-7000',
      responsavel: 'Juliana Lima',
      status: 'Pendente',
      dataCadastro: '2024-03-01T15:00:00Z'
    },
    {
      id: 7,
      nome: 'Banco Bradesco S.A.',
      sigla: 'BRADESCO',
      tipo: 'BANCO',
      esfera: 'Federal',
      uf: 'SP',
      cnpj: '60.746.948/0001-12',
      email: 'institucional@bradesco.com.br',
      telefone: '(11) 2194-0922',
      responsavel: 'Roberto Alves',
      status: 'Ativo',
      dataCadastro: '2024-02-20T10:30:00Z'
    },
    {
      id: 8,
      nome: 'Departamento Nacional de Trânsito',
      sigla: 'DENATRAN',
      tipo: 'OUTRO_ORGAO',
      esfera: 'Federal',
      uf: 'DF',
      cnpj: '00.394.544/0001-00',
      email: 'denatran@infraestrutura.gov.br',
      telefone: '(61) 2029-8000',
      responsavel: 'Fernando Souza',
      status: 'Ativo',
      dataCadastro: '2024-01-05T09:00:00Z'
    }
  ]);
  
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [showModal, setShowModal] = useState(false);
  const [editingParticipant, setEditingParticipant] = useState(null);
  const [formData, setFormData] = useState({
    nome: '',
    sigla: '',
    tipo: 'DETRAN',
    esfera: 'Estadual',
    uf: '',
    cnpj: '',
    email: '',
    telefone: '',
    responsavel: '',
    status: 'Ativo'
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (editingParticipant) {
      // Atualizar participante existente
      const updatedParticipants = participants.map(p => 
        p.id === editingParticipant.id ? { ...formData, id: p.id, dataCadastro: p.dataCadastro } : p
      );
      setParticipants(updatedParticipants);
    } else {
      // Criar novo participante
      const newParticipant = {
        ...formData,
        id: Date.now(),
        dataCadastro: new Date().toISOString()
      };
      setParticipants([...participants, newParticipant]);
    }
    
    closeModal();
  };

  const handleEdit = (participant) => {
    setEditingParticipant(participant);
    setFormData(participant);
    setShowModal(true);
  };

  const handleDelete = (id) => {
    if (window.confirm('Tem certeza que deseja excluir este participante?')) {
      setParticipants(participants.filter(p => p.id !== id));
    }
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingParticipant(null);
    setFormData({
      nome: '',
      sigla: '',
      tipo: 'DETRAN',
      esfera: 'Estadual',
      uf: '',
      cnpj: '',
      email: '',
      telefone: '',
      responsavel: '',
      status: 'Ativo'
    });
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case 'DETRAN':
        return <Building2 className="w-5 h-5" />;
      case 'BANCO':
        return <Landmark className="w-5 h-5" />;
      case 'OUTRO_ORGAO':
        return <Building className="w-5 h-5" />;
      default:
        return <Building className="w-5 h-5" />;
    }
  };

  const getTypeLabel = (type) => {
    switch (type) {
      case 'DETRAN':
        return { label: 'DETRAN', color: 'bg-blue-100 text-blue-700' };
      case 'BANCO':
        return { label: 'Banco', color: 'bg-green-100 text-green-700' };
      case 'OUTRO_ORGAO':
        return { label: 'Outro Órgão', color: 'bg-purple-100 text-purple-700' };
      default:
        return { label: type, color: 'bg-gray-100 text-gray-700' };
    }
  };

  const filteredParticipants = participants.filter(participant => {
    const matchesSearch = 
      participant.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
      participant.sigla.toLowerCase().includes(searchTerm.toLowerCase()) ||
      participant.cnpj.includes(searchTerm);
    
    const matchesType = filterType === 'all' || participant.tipo === filterType;
    const matchesStatus = filterStatus === 'all' || participant.status === filterStatus;
    
    return matchesSearch && matchesType && matchesStatus;
  });

  const estadosBrasileiros = [
    'AC', 'AL', 'AP', 'AM', 'BA', 'CE', 'DF', 'ES', 'GO', 'MA', 'MT', 'MS', 'MG', 
    'PA', 'PB', 'PR', 'PE', 'PI', 'RJ', 'RN', 'RS', 'RO', 'RR', 'SC', 'SP', 'SE', 'TO'
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Participantes da Rede</h1>
          <p className="text-gray-600 mt-2">Gestão de DETRANs, Bancos e Órgãos participantes da rede blockchain</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Plus className="w-5 h-5 mr-2" />
          Novo Participante
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total de Participantes</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">{participants.length}</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <Building2 className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">DETRANs</p>
              <p className="text-3xl font-bold text-blue-600 mt-2">
                {participants.filter(p => p.tipo === 'DETRAN').length}
              </p>
            </div>
            <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center">
              <Building2 className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Bancos</p>
              <p className="text-3xl font-bold text-green-600 mt-2">
                {participants.filter(p => p.tipo === 'BANCO').length}
              </p>
            </div>
            <div className="w-12 h-12 bg-green-50 rounded-lg flex items-center justify-center">
              <Landmark className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Outros Órgãos</p>
              <p className="text-3xl font-bold text-purple-600 mt-2">
                {participants.filter(p => p.tipo === 'OUTRO_ORGAO').length}
              </p>
            </div>
            <div className="w-12 h-12 bg-purple-50 rounded-lg flex items-center justify-center">
              <Building className="w-6 h-6 text-purple-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {/* Search */}
          <div className="md:col-span-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Buscar por nome, sigla ou CNPJ..."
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
              <option value="DETRAN">DETRANs</option>
              <option value="BANCO">Bancos</option>
              <option value="OUTRO_ORGAO">Outros Órgãos</option>
            </select>
          </div>

          {/* Filter by Status */}
          <div>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">Todos os Status</option>
              <option value="Ativo">Ativo</option>
              <option value="Inativo">Inativo</option>
              <option value="Pendente">Pendente</option>
            </select>
          </div>
        </div>
      </div>

      {/* Results count */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-600">
          Mostrando <span className="font-semibold">{filteredParticipants.length}</span> participantes
        </p>
      </div>

      {/* Participants Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Participante
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Tipo
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Esfera
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  UF
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  CNPJ
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Responsável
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
              {filteredParticipants.map((participant) => {
                const typeInfo = getTypeLabel(participant.tipo);
                return (
                  <tr key={participant.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center mr-3">
                          {getTypeIcon(participant.tipo)}
                        </div>
                        <div>
                          <div className="text-sm font-semibold text-gray-900">{participant.nome}</div>
                          <div className="text-xs text-gray-500">{participant.sigla}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 py-1 text-xs font-semibold rounded-full ${typeInfo.color}`}>
                        {typeInfo.label}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="text-sm text-gray-900">{participant.esfera}</span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="text-sm font-semibold text-gray-900">{participant.uf}</span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="text-sm font-mono text-gray-600">{participant.cnpj}</span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="text-sm text-gray-900">{participant.responsavel}</span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`flex items-center text-sm ${
                        participant.status === 'Ativo' ? 'text-green-600' :
                        participant.status === 'Inativo' ? 'text-red-600' :
                        'text-yellow-600'
                      }`}>
                        <span className={`w-2 h-2 rounded-full mr-2 ${
                          participant.status === 'Ativo' ? 'bg-green-500' :
                          participant.status === 'Inativo' ? 'bg-red-500' :
                          'bg-yellow-500'
                        }`}></span>
                        {participant.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => handleEdit(participant)}
                          className="text-blue-600 hover:text-blue-800"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(participant.id)}
                          className="text-red-600 hover:text-red-800"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-gray-900">
                  {editingParticipant ? 'Editar Participante' : 'Novo Participante'}
                </h2>
                <button
                  onClick={closeModal}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Nome da Instituição *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.nome}
                    onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Ex: Departamento Estadual de Trânsito de São Paulo"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Sigla *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.sigla}
                    onChange={(e) => setFormData({ ...formData, sigla: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Ex: DETRAN-SP"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Tipo *
                  </label>
                  <select
                    required
                    value={formData.tipo}
                    onChange={(e) => setFormData({ ...formData, tipo: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="DETRAN">DETRAN</option>
                    <option value="BANCO">Banco</option>
                    <option value="OUTRO_ORGAO">Outro Órgão</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Esfera *
                  </label>
                  <select
                    required
                    value={formData.esfera}
                    onChange={(e) => setFormData({ ...formData, esfera: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="Estadual">Estadual</option>
                    <option value="Federal">Federal</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    UF *
                  </label>
                  <select
                    required
                    value={formData.uf}
                    onChange={(e) => setFormData({ ...formData, uf: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">Selecione...</option>
                    {estadosBrasileiros.map(uf => (
                      <option key={uf} value={uf}>{uf}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    CNPJ *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.cnpj}
                    onChange={(e) => setFormData({ ...formData, cnpj: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="00.000.000/0000-00"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="contato@instituicao.gov.br"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Telefone
                  </label>
                  <input
                    type="tel"
                    value={formData.telefone}
                    onChange={(e) => setFormData({ ...formData, telefone: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="(11) 1234-5678"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Responsável *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.responsavel}
                    onChange={(e) => setFormData({ ...formData, responsavel: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Nome do responsável"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Status *
                  </label>
                  <select
                    required
                    value={formData.status}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="Ativo">Ativo</option>
                    <option value="Inativo">Inativo</option>
                    <option value="Pendente">Pendente</option>
                  </select>
                </div>
              </div>

              <div className="flex items-center justify-end space-x-3 pt-4 border-t border-gray-200">
                <button
                  type="button"
                  onClick={closeModal}
                  className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  <Save className="w-4 h-4 mr-2" />
                  {editingParticipant ? 'Salvar Alterações' : 'Cadastrar Participante'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Participants;
