from flask import Blueprint, jsonify, request

participants_bp = Blueprint('participants', __name__)

@participants_bp.route('/api/participants', methods=['GET'])
def get_participants():
    """Retorna lista de participantes da rede"""
    participants = [
        {
            'id': 1,
            'nome': 'Departamento Estadual de Trânsito de São Paulo',
            'sigla': 'DETRAN-SP',
            'tipo': 'DETRAN',
            'esfera': 'Estadual',
            'uf': 'SP',
            'cnpj': '62.823.257/0001-09',
            'email': 'contato@detran.sp.gov.br',
            'telefone': '(11) 3311-5555',
            'responsavel': 'João Silva',
            'status': 'Ativo',
            'dataCadastro': '2024-01-15T10:00:00Z'
        },
        {
            'id': 2,
            'nome': 'Departamento Estadual de Trânsito do Rio de Janeiro',
            'sigla': 'DETRAN-RJ',
            'tipo': 'DETRAN',
            'esfera': 'Estadual',
            'uf': 'RJ',
            'cnpj': '42.498.600/0001-70',
            'email': 'contato@detran.rj.gov.br',
            'telefone': '(21) 2333-4444',
            'responsavel': 'Maria Santos',
            'status': 'Ativo',
            'dataCadastro': '2024-01-20T14:30:00Z'
        },
        {
            'id': 3,
            'nome': 'Banco do Brasil S.A.',
            'sigla': 'BB',
            'tipo': 'BANCO',
            'esfera': 'Federal',
            'uf': 'DF',
            'cnpj': '00.000.000/0001-91',
            'email': 'institucional@bb.com.br',
            'telefone': '(61) 3493-9000',
            'responsavel': 'Carlos Oliveira',
            'status': 'Ativo',
            'dataCadastro': '2024-02-10T09:00:00Z'
        },
        {
            'id': 4,
            'nome': 'Caixa Econômica Federal',
            'sigla': 'CEF',
            'tipo': 'BANCO',
            'esfera': 'Federal',
            'uf': 'DF',
            'cnpj': '00.360.305/0001-04',
            'email': 'contato@caixa.gov.br',
            'telefone': '(61) 3206-9999',
            'responsavel': 'Ana Paula',
            'status': 'Ativo',
            'dataCadastro': '2024-02-15T11:00:00Z'
        },
        {
            'id': 5,
            'nome': 'Secretaria Nacional de Trânsito',
            'sigla': 'SENATRAN',
            'tipo': 'OUTRO_ORGAO',
            'esfera': 'Federal',
            'uf': 'DF',
            'cnpj': '00.394.544/0058-81',
            'email': 'senatran@infraestrutura.gov.br',
            'telefone': '(61) 2029-7000',
            'responsavel': 'Pedro Costa',
            'status': 'Ativo',
            'dataCadastro': '2024-01-10T08:00:00Z'
        },
        {
            'id': 6,
            'nome': 'Departamento Estadual de Trânsito de Minas Gerais',
            'sigla': 'DETRAN-MG',
            'tipo': 'DETRAN',
            'esfera': 'Estadual',
            'uf': 'MG',
            'cnpj': '17.115.791/0001-50',
            'email': 'contato@detran.mg.gov.br',
            'telefone': '(31) 3379-7000',
            'responsavel': 'Juliana Lima',
            'status': 'Pendente',
            'dataCadastro': '2024-03-01T15:00:00Z'
        },
        {
            'id': 7,
            'nome': 'Banco Bradesco S.A.',
            'sigla': 'BRADESCO',
            'tipo': 'BANCO',
            'esfera': 'Federal',
            'uf': 'SP',
            'cnpj': '60.746.948/0001-12',
            'email': 'institucional@bradesco.com.br',
            'telefone': '(11) 2194-0922',
            'responsavel': 'Roberto Alves',
            'status': 'Ativo',
            'dataCadastro': '2024-02-20T10:30:00Z'
        },
        {
            'id': 8,
            'nome': 'Departamento Nacional de Trânsito',
            'sigla': 'DENATRAN',
            'tipo': 'OUTRO_ORGAO',
            'esfera': 'Federal',
            'uf': 'DF',
            'cnpj': '00.394.544/0001-00',
            'email': 'denatran@infraestrutura.gov.br',
            'telefone': '(61) 2029-8000',
            'responsavel': 'Fernando Souza',
            'status': 'Ativo',
            'dataCadastro': '2024-01-05T09:00:00Z'
        }
    ]
    return jsonify(participants)

@participants_bp.route('/api/participants', methods=['POST'])
def create_participant():
    """Cria novo participante"""
    data = request.get_json()
    return jsonify({'message': 'Participante criado com sucesso', 'data': data}), 201

@participants_bp.route('/api/participants/<int:participant_id>', methods=['PUT'])
def update_participant(participant_id):
    """Atualiza participante existente"""
    data = request.get_json()
    return jsonify({'message': 'Participante atualizado com sucesso', 'data': data})

@participants_bp.route('/api/participants/<int:participant_id>', methods=['DELETE'])
def delete_participant(participant_id):
    """Deleta participante"""
    return jsonify({'message': 'Participante deletado com sucesso'}), 200
