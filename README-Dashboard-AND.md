# Dashboard de Tokenização Veicular da AND

## Visão Geral

O **Dashboard de Tokenização Veicular da AND** é uma plataforma web completa desenvolvida para os Departamentos Estaduais de Trânsito (DETRANs), oferecendo transparência, rastreabilidade e governança digital no processo de primeiro emplacamento de veículos através da tecnologia blockchain Hyperledger Besu.

## Descrição Institucional

A Dashboard de Tokenização Veicular da AND é uma plataforma desenvolvida para os Departamentos Estaduais de Trânsito (DETRANs), com o propósito de oferecer transparência, rastreabilidade e governança digital no processo de primeiro emplacamento de veículos.

Construída sobre a rede blockchain Hyperledger Besu, a solução inaugura a primeira infraestrutura nacional de tokenização veicular, permitindo que cada veículo emplacado seja representado digitalmente por um ativo tokenizado (NFT). Essa representação garante impressões digitais únicas, invioláveis e auditáveis, assegurando conformidade com padrões de segurança, LGPD e diretrizes da SENATRAN.

Hospedada na Oracle Cloud, a dashboard integra painéis de monitoramento em tempo real, exibição de tokens emitidos, logs de transações e auditorias completas da rede. O sistema também dispõe de módulos de gestão de usuários e credenciamentos, bem como alertas e relatórios de conformidade, permitindo aos DETRANs um acompanhamento preciso de todas as etapas do processo digital.

O projeto é uma iniciativa da AND – Associação Nacional dos DETRANs, que lidera a criação de uma rede nacional colaborativa, inicialmente com dois DETRANs participantes e expansão planejada para todo o território brasileiro. Essa infraestrutura pioneira marca um avanço estratégico na modernização digital do registro e controle de veículos, consolidando o Brasil como referência em inovação governamental com blockchain.

## Arquitetura Técnica

### Frontend (React)

O frontend foi desenvolvido com **React 18** e utiliza as seguintes tecnologias:

- **Framework**: React com Vite
- **Estilização**: Tailwind CSS para design moderno e responsivo
- **Gráficos**: Recharts para visualizações de dados interativas
- **Ícones**: Lucide React
- **Roteamento**: React Router DOM
- **Componentes UI**: shadcn/ui

### Backend (Flask)

O backend foi implementado com **Flask (Python 3.11)** e fornece:

- **API RESTful** com endpoints para todas as funcionalidades
- **CORS** habilitado para desenvolvimento
- **Dados simulados** representando integração com blockchain
- **Arquitetura modular** com blueprints

### Estrutura do Projeto

```
/home/ubuntu/
├── dashboard-and/          # Frontend React
│   ├── src/
│   │   ├── components/
│   │   │   └── Layout.jsx
│   │   ├── pages/
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Tokens.jsx
│   │   │   ├── Transactions.jsx
│   │   │   ├── Users.jsx
│   │   │   ├── Compliance.jsx
│   │   │   └── Settings.jsx
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
└── api_backend/            # Backend Flask
    ├── src/
    │   ├── routes/
    │   │   ├── dashboard.py
    │   │   └── user.py
    │   ├── models/
    │   ├── static/
    │   └── main.py
    ├── venv/
    └── requirements.txt
```

## Funcionalidades Principais

### 1. Dashboard Principal

O dashboard principal oferece uma visão consolidada do sistema com:

- **Métricas em tempo real**:
  - Total de veículos tokenizados: 45.678
  - Tokens emitidos hoje: 234
  - DETRANs ativos na rede: 2
  - Taxa de conformidade LGPD: 98.5%

- **Gráficos interativos**:
  - Volume de emplacamentos por período (linha temporal)
  - Distribuição por DETRAN (gráfico de pizza)
  - Status de transações

- **Atividade recente**: Feed em tempo real de eventos do sistema
- **Alertas do sistema**: Notificações importantes
- **Status da rede**: Monitoramento de infraestrutura (Blockchain, Oracle Cloud, API Gateway)

### 2. Tokens Veiculares

Módulo completo para gestão de tokens NFT com:

- **Listagem detalhada** de todos os tokens emitidos
- **Informações por token**:
  - Placa do veículo
  - Chassi
  - DETRAN emissor
  - Marca, modelo, ano e cor
  - Data de emissão
  - Número do bloco blockchain
  - Token ID único (hash)
  - Status de validação

- **Filtros avançados**:
  - Por DETRAN
  - Por data
  - Por status

- **Busca**: Por placa, chassi ou token ID
- **Exportação**: Dados em formato CSV
- **Ações**: Visualizar detalhes, copiar hash, link para explorador blockchain

### 3. Logs de Transações

Sistema completo de auditoria com:

- **Histórico completo** de todas as transações blockchain
- **Informações detalhadas**:
  - Hash da transação
  - Número do bloco
  - Timestamp
  - Endereços (from/to)
  - Tipo de operação (mint, transfer, update, burn)
  - Gas usado e preço
  - Status da transação
  - Placa associada

- **Filtros**: Por tipo de transação
- **Busca**: Por hash, placa ou número do bloco
- **Exportação**: CSV/PDF para auditoria
- **Interface tabular** responsiva e paginada

### 4. Gestão de Usuários

Módulo completo de administração de usuários com:

- **Credenciamento** de usuários dos DETRANs
- **Níveis de acesso**:
  - **Administrador**: Acesso total ao sistema
  - **Operador**: Emissão de tokens e operações básicas
  - **Auditor**: Acesso somente leitura para auditoria
  - **Visualizador**: Visualização de dados sem permissões de edição

- **Informações por usuário**:
  - Nome e email
  - DETRAN de origem
  - Função/role
  - Status (ativo/inativo)
  - Último acesso
  - Data de criação

- **Estatísticas**:
  - Total de usuários
  - Usuários ativos
  - Distribuição por função

- **Ações**: Editar, excluir, gerenciar permissões
- **Filtros**: Por função e DETRAN
- **Busca**: Por nome, email ou DETRAN

### 5. Conformidade e Auditoria

Sistema robusto de monitoramento de conformidade com:

- **Taxa de conformidade geral**: 98.5%
- **Scores individuais**:
  - LGPD: 99.2%
  - SENATRAN: 98.5%
  - ANPD: 97.8%

- **Gráficos de evolução**:
  - Evolução mensal de conformidade (barras)
  - Conformidade por categoria (pizza)

- **Relatórios recentes**:
  - Relatório Mensal LGPD
  - Auditoria SENATRAN
  - Conformidade ANPD
  - Relatório de Segurança

- **Auditorias agendadas**:
  - Auditoria LGPD Trimestral
  - Revisão SENATRAN
  - Inspeção ANPD

- **Pendências**: Lista de itens que requerem atenção
- **Exportação**: Relatórios em múltiplos formatos

### 6. Configurações

Painel completo de configurações do sistema com abas:

#### Geral
- Nome da organização
- DETRAN principal
- Fuso horário
- Idioma

#### Notificações
- Alertas de segurança
- Notificações de novos tokens
- Relatórios de conformidade
- Atualizações do sistema
- Email para notificações

#### Segurança
- Autenticação de dois fatores (2FA)
- Alteração de senha
- Gestão de sessões ativas

#### Blockchain
- Status da rede Hyperledger Besu
- RPC Endpoint: `https://besu.and.gov.br:8545`
- Chain ID: 2025
- Endereço do contrato NFT
- Bloco atual
- Gas price médio

#### API
- Chave de API
- Webhook URL
- Rate limits
- Endpoints disponíveis

## Design e UX

O dashboard foi desenvolvido com foco em:

- **Design moderno e profissional**: Interface limpa com hierarquia visual clara
- **Responsividade**: Funciona perfeitamente em desktop, tablet e mobile
- **Acessibilidade**: Cores contrastantes e navegação intuitiva
- **Micro-interações**: Hover states, transições suaves e feedback visual
- **Paleta de cores institucional**:
  - Primary: Azul (#1E40AF, #3B82F6)
  - Success: Verde (#10B981)
  - Warning: Amarelo (#F59E0B)
  - Danger: Vermelho (#EF4444)
  - Neutral: Cinzas (#F3F4F6, #6B7280, #1F2937)

## Endpoints da API

### Dashboard
- `GET /api/dashboard/stats` - Estatísticas gerais do dashboard

### Tokens
- `GET /api/tokens` - Lista todos os tokens veiculares

### Transações
- `GET /api/transactions` - Lista todas as transações blockchain

### Usuários
- `GET /api/users` - Lista todos os usuários do sistema

### Conformidade
- `GET /api/compliance` - Dados de conformidade e auditoria

## Como Executar

### Frontend (React)

```bash
cd /home/ubuntu/dashboard-and
pnpm install
pnpm run dev --host
```

O frontend estará disponível em: `http://localhost:5173`

### Backend (Flask)

```bash
cd /home/ubuntu/api_backend
source venv/bin/activate
python src/main.py
```

O backend estará disponível em: `http://localhost:5000`

## Tecnologias Utilizadas

### Frontend
- React 18
- Vite
- Tailwind CSS
- Recharts
- Lucide React
- React Router DOM
- shadcn/ui

### Backend
- Python 3.11
- Flask 3.1
- Flask-CORS
- SQLAlchemy (para futuras integrações com banco de dados)

## Segurança e Conformidade

O sistema foi desenvolvido considerando:

- **LGPD**: Proteção de dados pessoais dos proprietários de veículos
- **SENATRAN**: Conformidade com diretrizes nacionais de trânsito
- **ANPD**: Adequação às normas da Autoridade Nacional de Proteção de Dados
- **Blockchain**: Imutabilidade e rastreabilidade de registros
- **Auditoria**: Logs completos de todas as operações

## Dados Simulados

O sistema atualmente utiliza dados simulados (mock data) que representam:

- 5 tokens veiculares de exemplo
- 6 transações blockchain
- 6 usuários com diferentes funções
- Métricas e estatísticas realistas
- Dados de conformidade e auditoria

Para produção, esses dados seriam substituídos por integrações reais com:
- Rede Hyperledger Besu
- APIs dos DETRANs
- Banco de dados Oracle
- Sistemas de autenticação governamentais

## Expansão Futura

O sistema está preparado para:

- Integração com mais DETRANs (expansão nacional)
- Conexão real com blockchain Hyperledger Besu
- Integração com Oracle Cloud Infrastructure
- Sistema de notificações em tempo real (WebSockets)
- Módulo de relatórios avançados com BI
- App mobile para operadores de campo
- API pública para integração com sistemas terceiros

## Suporte e Contato

**AND - Associação Nacional dos DETRANs**

Este é um projeto pioneiro que marca um avanço estratégico na modernização digital do registro e controle de veículos no Brasil, consolidando o país como referência em inovação governamental com blockchain.

---

**Desenvolvido com tecnologias modernas e boas práticas de desenvolvimento web.**
