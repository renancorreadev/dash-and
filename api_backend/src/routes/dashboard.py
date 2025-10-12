from flask import Blueprint, jsonify
from datetime import datetime, timedelta
import random

dashboard_bp = Blueprint('dashboard', __name__)

@dashboard_bp.route('/dashboard/stats', methods=['GET'])
def get_dashboard_stats():
    """Retorna estatísticas gerais do dashboard"""
    return jsonify({
        'totalTokens': 45678,
        'tokensToday': 234,
        'activeDetrans': 2,
        'compliance': 98.5,
        'monthlyData': [
            {'month': 'Mai', 'tokens': 3200},
            {'month': 'Jun', 'tokens': 4100},
            {'month': 'Jul', 'tokens': 5300},
            {'month': 'Ago', 'tokens': 6800},
            {'month': 'Set', 'tokens': 8200},
            {'month': 'Out', 'tokens': 9500}
        ],
        'detranData': [
            {'name': 'DETRAN-SP', 'value': 28450, 'color': '#3B82F6'},
            {'name': 'DETRAN-RJ', 'value': 17228, 'color': '#10B981'}
        ],
        'recentActivity': [
            {
                'id': 1,
                'type': 'success',
                'message': 'Token NFT emitido - Placa ABC1D23',
                'time': '2 min atrás',
                'detran': 'DETRAN-SP'
            },
            {
                'id': 2,
                'type': 'success',
                'message': 'Token NFT emitido - Placa XYZ9K87',
                'time': '5 min atrás',
                'detran': 'DETRAN-RJ'
            },
            {
                'id': 3,
                'type': 'info',
                'message': 'Auditoria LGPD concluída com sucesso',
                'time': '15 min atrás',
                'detran': 'Sistema'
            },
            {
                'id': 4,
                'type': 'success',
                'message': 'Token NFT emitido - Placa DEF4G56',
                'time': '18 min atrás',
                'detran': 'DETRAN-SP'
            },
            {
                'id': 5,
                'type': 'warning',
                'message': 'Certificado próximo ao vencimento',
                'time': '1 hora atrás',
                'detran': 'Sistema'
            }
        ],
        'alerts': [
            {
                'id': 1,
                'type': 'info',
                'title': 'Atualização de Sistema',
                'message': 'Nova versão disponível para deploy'
            },
            {
                'id': 2,
                'type': 'success',
                'title': 'Backup Concluído',
                'message': 'Backup automático realizado com sucesso'
            }
        ]
    })

@dashboard_bp.route('/tokens', methods=['GET'])
def get_tokens():
    """Retorna lista de tokens veiculares"""
    tokens = [
        {
            'tokenId': '0x7f8a9b2c3d4e5f6a7b8c9d0e1f2a3b4c',
            'placa': 'ABC1D23',
            'chassi': '9BWZZZ377VT004251',
            'detran': 'DETRAN-SP',
            'timestamp': '2025-10-05T14:30:00Z',
            'blockNumber': 1234567,
            'txHash': '0x9e3f8a7b6c5d4e3f2a1b0c9d8e7f6a5b',
            'status': 'active',
            'marca': 'Volkswagen',
            'modelo': 'Gol',
            'ano': 2025,
            'cor': 'Branco'
        },
        {
            'tokenId': '0x8g9b0c1d2e3f4g5h6i7j8k9l0m1n2o3p',
            'placa': 'XYZ9K87',
            'chassi': '9BWZZZ377VT004252',
            'detran': 'DETRAN-RJ',
            'timestamp': '2025-10-05T14:25:00Z',
            'blockNumber': 1234566,
            'txHash': '0x8e2f7a6b5c4d3e2f1a0b9c8d7e6f5a4b',
            'status': 'active',
            'marca': 'Chevrolet',
            'modelo': 'Onix',
            'ano': 2025,
            'cor': 'Prata'
        },
        {
            'tokenId': '0x9h0c1d2e3f4g5h6i7j8k9l0m1n2o3p4q',
            'placa': 'DEF4G56',
            'chassi': '9BWZZZ377VT004253',
            'detran': 'DETRAN-SP',
            'timestamp': '2025-10-05T14:12:00Z',
            'blockNumber': 1234565,
            'txHash': '0x7d1e6a5b4c3d2e1f0a9b8c7d6e5f4a3b',
            'status': 'active',
            'marca': 'Fiat',
            'modelo': 'Argo',
            'ano': 2025,
            'cor': 'Vermelho'
        },
        {
            'tokenId': '0xa1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6',
            'placa': 'GHI7J89',
            'chassi': '9BWZZZ377VT004254',
            'detran': 'DETRAN-RJ',
            'timestamp': '2025-10-05T13:45:00Z',
            'blockNumber': 1234564,
            'txHash': '0x6c0d5a4b3c2d1e0f9a8b7c6d5e4f3a2b',
            'status': 'active',
            'marca': 'Hyundai',
            'modelo': 'HB20',
            'ano': 2025,
            'cor': 'Preto'
        },
        {
            'tokenId': '0xb2c3d4e5f6g7h8i9j0k1l2m3n4o5p6q7',
            'placa': 'JKL0M12',
            'chassi': '9BWZZZ377VT004255',
            'detran': 'DETRAN-SP',
            'timestamp': '2025-10-05T13:20:00Z',
            'blockNumber': 1234563,
            'txHash': '0x5b9c4a3b2c1d0e9f8a7b6c5d4e3f2a1b',
            'status': 'active',
            'marca': 'Toyota',
            'modelo': 'Corolla',
            'ano': 2025,
            'cor': 'Branco'
        }
    ]
    return jsonify(tokens)

@dashboard_bp.route('/transactions', methods=['GET'])
def get_transactions():
    """Retorna lista de transações"""
    transactions = [
        {
            'txHash': '0x9e3f8a7b6c5d4e3f2a1b0c9d8e7f6a5b4c3d2e1f',
            'blockNumber': 1234567,
            'timestamp': '2025-10-05T14:30:00Z',
            'from': '0x1234567890abcdef1234567890abcdef12345678',
            'to': '0xabcdef1234567890abcdef1234567890abcdef12',
            'type': 'mint',
            'status': 'success',
            'value': '0 ETH',
            'placa': 'ABC1D23'
        },
        {
            'txHash': '0x8e2f7a6b5c4d3e2f1a0b9c8d7e6f5a4b3c2d1e0f',
            'blockNumber': 1234566,
            'timestamp': '2025-10-05T14:25:00Z',
            'from': '0x2345678901bcdef2345678901bcdef2345678901',
            'to': '0xbcdef2345678901bcdef2345678901bcdef23456',
            'type': 'mint',
            'status': 'success',
            'value': '0 ETH',
            'placa': 'XYZ9K87'
        },
        {
            'txHash': '0x7d1e6a5b4c3d2e1f0a9b8c7d6e5f4a3b2c1d0e9f',
            'blockNumber': 1234565,
            'timestamp': '2025-10-05T14:12:00Z',
            'from': '0x3456789012cdef3456789012cdef3456789012cd',
            'to': '0xcdef3456789012cdef3456789012cdef34567890',
            'type': 'mint',
            'status': 'success',
            'value': '0 ETH',
            'placa': 'DEF4G56'
        },
        {
            'txHash': '0x6c0d5a4b3c2d1e0f9a8b7c6d5e4f3a2b1c0d9e8f',
            'blockNumber': 1234564,
            'timestamp': '2025-10-05T13:45:00Z',
            'from': '0x4567890123def4567890123def4567890123def4',
            'to': '0xdef4567890123def4567890123def4567890123d',
            'type': 'transfer',
            'status': 'success',
            'value': '0 ETH',
            'placa': 'GHI7J89'
        },
        {
            'txHash': '0x5b9c4a3b2c1d0e9f8a7b6c5d4e3f2a1b0c9d8e7f',
            'blockNumber': 1234563,
            'timestamp': '2025-10-05T13:20:00Z',
            'from': '0x567890124ef567890124ef567890124ef567890',
            'to': '0xef567890124ef567890124ef567890124ef56789',
            'type': 'mint',
            'status': 'success',
            'value': '0 ETH',
            'placa': 'JKL0M12'
        },
        {
            'txHash': '0x4a8b3a2b1c0d9e8f7a6b5c4d3e2f1a0b9c8d7e6f',
            'blockNumber': 1234562,
            'timestamp': '2025-10-05T12:55:00Z',
            'from': '0x67890125f67890125f67890125f67890125f6789',
            'to': '0xf67890125f67890125f67890125f67890125f678',
            'type': 'update',
            'status': 'success',
            'value': '0 ETH',
            'placa': 'MNO3P45'
        }
    ]
    return jsonify(transactions)

@dashboard_bp.route('/users', methods=['GET'])
def get_users():
    """Retorna lista de usuários"""
    users = [
        {
            'id': 1,
            'name': 'João Silva',
            'email': 'joao.silva@detran.sp.gov.br',
            'detran': 'DETRAN-SP',
            'role': 'admin',
            'status': 'active',
            'lastLogin': '2025-10-05T14:30:00Z',
            'createdAt': '2025-01-15T10:00:00Z'
        },
        {
            'id': 2,
            'name': 'Maria Santos',
            'email': 'maria.santos@detran.sp.gov.br',
            'detran': 'DETRAN-SP',
            'role': 'operator',
            'status': 'active',
            'lastLogin': '2025-10-05T13:45:00Z',
            'createdAt': '2025-02-20T11:30:00Z'
        },
        {
            'id': 3,
            'name': 'Carlos Oliveira',
            'email': 'carlos.oliveira@detran.rj.gov.br',
            'detran': 'DETRAN-RJ',
            'role': 'admin',
            'status': 'active',
            'lastLogin': '2025-10-05T12:15:00Z',
            'createdAt': '2025-01-20T09:00:00Z'
        },
        {
            'id': 4,
            'name': 'Ana Paula',
            'email': 'ana.paula@detran.rj.gov.br',
            'detran': 'DETRAN-RJ',
            'role': 'auditor',
            'status': 'active',
            'lastLogin': '2025-10-05T11:30:00Z',
            'createdAt': '2025-03-10T14:20:00Z'
        },
        {
            'id': 5,
            'name': 'Pedro Costa',
            'email': 'pedro.costa@detran.sp.gov.br',
            'detran': 'DETRAN-SP',
            'role': 'viewer',
            'status': 'active',
            'lastLogin': '2025-10-04T16:45:00Z',
            'createdAt': '2025-04-05T10:15:00Z'
        },
        {
            'id': 6,
            'name': 'Juliana Lima',
            'email': 'juliana.lima@detran.rj.gov.br',
            'detran': 'DETRAN-RJ',
            'role': 'operator',
            'status': 'inactive',
            'lastLogin': '2025-09-28T09:20:00Z',
            'createdAt': '2025-02-15T13:40:00Z'
        }
    ]
    return jsonify(users)

@dashboard_bp.route('/compliance', methods=['GET'])
def get_compliance():
    """Retorna dados de conformidade"""
    return jsonify({
        'overallScore': 98.5,
        'lgpdScore': 99.2,
        'senatranScore': 98.5,
        'anpdScore': 97.8,
        'monthlyCompliance': [
            {'month': 'Mai', 'lgpd': 98.5, 'senatran': 97.8, 'anpd': 96.5},
            {'month': 'Jun', 'lgpd': 98.8, 'senatran': 98.2, 'anpd': 97.0},
            {'month': 'Jul', 'lgpd': 99.0, 'senatran': 98.5, 'anpd': 97.5},
            {'month': 'Ago', 'lgpd': 99.1, 'senatran': 98.7, 'anpd': 97.8},
            {'month': 'Set', 'lgpd': 99.2, 'senatran': 98.8, 'anpd': 98.0},
            {'month': 'Out', 'lgpd': 99.2, 'senatran': 98.5, 'anpd': 97.8}
        ],
        'complianceByCategory': [
            {'name': 'Proteção de Dados', 'value': 99.2, 'color': '#10B981'},
            {'name': 'Auditoria', 'value': 98.5, 'color': '#3B82F6'},
            {'name': 'Segurança', 'value': 97.8, 'color': '#8B5CF6'},
            {'name': 'Documentação', 'value': 96.5, 'color': '#F59E0B'}
        ],
        'recentReports': [
            {
                'id': 1,
                'title': 'Relatório Mensal LGPD - Setembro 2025',
                'date': '2025-10-01T10:00:00Z',
                'type': 'lgpd',
                'status': 'approved',
                'score': 99.2
            },
            {
                'id': 2,
                'title': 'Auditoria SENATRAN - Q3 2025',
                'date': '2025-09-28T14:30:00Z',
                'type': 'senatran',
                'status': 'approved',
                'score': 98.5
            },
            {
                'id': 3,
                'title': 'Conformidade ANPD - Setembro 2025',
                'date': '2025-09-25T09:15:00Z',
                'type': 'anpd',
                'status': 'approved',
                'score': 97.8
            },
            {
                'id': 4,
                'title': 'Relatório de Segurança - Setembro 2025',
                'date': '2025-09-20T11:45:00Z',
                'type': 'security',
                'status': 'approved',
                'score': 98.0
            }
        ],
        'upcomingAudits': [
            {
                'id': 1,
                'title': 'Auditoria LGPD Trimestral',
                'date': '2025-10-15T10:00:00Z',
                'type': 'lgpd'
            },
            {
                'id': 2,
                'title': 'Revisão SENATRAN',
                'date': '2025-10-20T14:00:00Z',
                'type': 'senatran'
            },
            {
                'id': 3,
                'title': 'Inspeção ANPD',
                'date': '2025-10-25T09:00:00Z',
                'type': 'anpd'
            }
        ],
        'issues': [
            {
                'id': 1,
                'severity': 'low',
                'title': 'Atualização de documentação pendente',
                'description': 'Política de privacidade precisa ser atualizada',
                'dueDate': '2025-10-10T00:00:00Z'
            },
            {
                'id': 2,
                'severity': 'low',
                'title': 'Renovação de certificado SSL',
                'description': 'Certificado expira em 45 dias',
                'dueDate': '2025-11-20T00:00:00Z'
            }
        ]
    })
