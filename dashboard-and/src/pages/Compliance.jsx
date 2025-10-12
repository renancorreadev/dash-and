import { useState, useEffect } from 'react';
import { Shield, FileText, Download, CheckCircle, AlertTriangle, Calendar } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const Compliance = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setData({
        overallScore: 98.5,
        lgpdScore: 99.2,
        senatranScore: 98.5,
        anpdScore: 97.8,
        monthlyCompliance: [
          { month: 'Mai', lgpd: 98.5, senatran: 97.8, anpd: 96.5 },
          { month: 'Jun', lgpd: 98.8, senatran: 98.2, anpd: 97.0 },
          { month: 'Jul', lgpd: 99.0, senatran: 98.5, anpd: 97.5 },
          { month: 'Ago', lgpd: 99.1, senatran: 98.7, anpd: 97.8 },
          { month: 'Set', lgpd: 99.2, senatran: 98.8, anpd: 98.0 },
          { month: 'Out', lgpd: 99.2, senatran: 98.5, anpd: 97.8 }
        ],
        complianceByCategory: [
          { name: 'Proteção de Dados', value: 99.2, color: '#10B981' },
          { name: 'Auditoria', value: 98.5, color: '#3B82F6' },
          { name: 'Segurança', value: 97.8, color: '#8B5CF6' },
          { name: 'Documentação', value: 96.5, color: '#F59E0B' }
        ],
        recentReports: [
          {
            id: 1,
            title: 'Relatório Mensal LGPD - Setembro 2025',
            date: '2025-10-01T10:00:00Z',
            type: 'lgpd',
            status: 'approved',
            score: 99.2
          },
          {
            id: 2,
            title: 'Auditoria SENATRAN - Q3 2025',
            date: '2025-09-28T14:30:00Z',
            type: 'senatran',
            status: 'approved',
            score: 98.5
          },
          {
            id: 3,
            title: 'Conformidade ANPD - Setembro 2025',
            date: '2025-09-25T09:15:00Z',
            type: 'anpd',
            status: 'approved',
            score: 97.8
          },
          {
            id: 4,
            title: 'Relatório de Segurança - Setembro 2025',
            date: '2025-09-20T11:45:00Z',
            type: 'security',
            status: 'approved',
            score: 98.0
          }
        ],
        upcomingAudits: [
          {
            id: 1,
            title: 'Auditoria LGPD Trimestral',
            date: '2025-10-15T10:00:00Z',
            type: 'lgpd'
          },
          {
            id: 2,
            title: 'Revisão SENATRAN',
            date: '2025-10-20T14:00:00Z',
            type: 'senatran'
          },
          {
            id: 3,
            title: 'Inspeção ANPD',
            date: '2025-10-25T09:00:00Z',
            type: 'anpd'
          }
        ],
        issues: [
          {
            id: 1,
            severity: 'low',
            title: 'Atualização de documentação pendente',
            description: 'Política de privacidade precisa ser atualizada',
            dueDate: '2025-10-10T00:00:00Z'
          },
          {
            id: 2,
            severity: 'low',
            title: 'Renovação de certificado SSL',
            description: 'Certificado expira em 45 dias',
            dueDate: '2025-11-20T00:00:00Z'
          }
        ]
      });
      setLoading(false);
    }, 800);
  }, []);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: 'long',
      year: 'numeric'
    });
  };

  const getTypeLabel = (type) => {
    const types = {
      lgpd: { label: 'LGPD', color: 'bg-green-100 text-green-700' },
      senatran: { label: 'SENATRAN', color: 'bg-blue-100 text-blue-700' },
      anpd: { label: 'ANPD', color: 'bg-purple-100 text-purple-700' },
      security: { label: 'Segurança', color: 'bg-orange-100 text-orange-700' }
    };
    return types[type] || types.lgpd;
  };

  const getSeverityInfo = (severity) => {
    const severities = {
      low: { label: 'Baixa', color: 'bg-yellow-100 text-yellow-700', icon: AlertTriangle },
      medium: { label: 'Média', color: 'bg-orange-100 text-orange-700', icon: AlertTriangle },
      high: { label: 'Alta', color: 'bg-red-100 text-red-700', icon: AlertTriangle }
    };
    return severities[severity] || severities.low;
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  const ScoreCard = ({ title, score, icon: Icon, color }) => (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-4">
        <div className={`w-12 h-12 ${color} rounded-xl flex items-center justify-center`}>
          <Icon className="w-6 h-6 text-white" />
        </div>
        <span className="text-3xl font-bold text-gray-900">{score}%</span>
      </div>
      <h3 className="text-sm font-medium text-gray-600">{title}</h3>
      <div className="mt-3 bg-gray-200 rounded-full h-2">
        <div 
          className={`h-2 rounded-full ${color.replace('bg-', 'bg-opacity-100 bg-')}`}
          style={{ width: `${score}%` }}
        ></div>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Conformidade e Auditoria</h1>
        <p className="text-gray-600 mt-2">Monitoramento de conformidade LGPD, SENATRAN e ANPD</p>
      </div>

      {/* Overall Score */}
      <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl shadow-lg p-8 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold mb-2">Taxa de Conformidade Geral</h2>
            <p className="text-green-100">Todas as métricas de conformidade consolidadas</p>
          </div>
          <div className="text-right">
            <div className="text-6xl font-bold">{data.overallScore}%</div>
            <div className="flex items-center justify-end mt-2 text-green-100">
              <CheckCircle className="w-5 h-5 mr-2" />
              <span>Excelente</span>
            </div>
          </div>
        </div>
      </div>

      {/* Score Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <ScoreCard
          title="Conformidade LGPD"
          score={data.lgpdScore}
          icon={Shield}
          color="bg-green-600"
        />
        <ScoreCard
          title="Conformidade SENATRAN"
          score={data.senatranScore}
          icon={FileText}
          color="bg-blue-600"
        />
        <ScoreCard
          title="Conformidade ANPD"
          score={data.anpdScore}
          icon={Shield}
          color="bg-purple-600"
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Monthly Compliance Trend */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Evolução Mensal de Conformidade</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={data.monthlyCompliance}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="month" stroke="#6b7280" />
              <YAxis stroke="#6b7280" domain={[90, 100]} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }}
              />
              <Legend />
              <Bar dataKey="lgpd" fill="#10B981" name="LGPD" />
              <Bar dataKey="senatran" fill="#3B82F6" name="SENATRAN" />
              <Bar dataKey="anpd" fill="#8B5CF6" name="ANPD" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Compliance by Category */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Conformidade por Categoria</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={data.complianceByCategory}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${name}: ${value}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {data.complianceByCategory.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }}
                formatter={(value) => `${value}%`}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Reports and Upcoming Audits */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Reports */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Relatórios Recentes</h3>
            <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">
              Ver todos
            </button>
          </div>
          <div className="space-y-4">
            {data.recentReports.map((report) => {
              const typeInfo = getTypeLabel(report.type);
              return (
                <div key={report.id} className="flex items-start justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                  <div className="flex-1">
                    <h4 className="text-sm font-semibold text-gray-900 mb-1">{report.title}</h4>
                    <div className="flex items-center space-x-2 mb-2">
                      <span className={`px-2 py-0.5 text-xs font-semibold rounded-full ${typeInfo.color}`}>
                        {typeInfo.label}
                      </span>
                      <span className="text-xs text-gray-500">{formatDate(report.date)}</span>
                    </div>
                    <div className="flex items-center text-sm">
                      <span className="text-gray-600 mr-2">Score:</span>
                      <span className="font-semibold text-green-600">{report.score}%</span>
                    </div>
                  </div>
                  <button className="ml-4 p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                    <Download className="w-4 h-4" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* Upcoming Audits */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Auditorias Agendadas</h3>
            <Calendar className="w-5 h-5 text-gray-400" />
          </div>
          <div className="space-y-4">
            {data.upcomingAudits.map((audit) => {
              const typeInfo = getTypeLabel(audit.type);
              return (
                <div key={audit.id} className="flex items-start p-4 border-l-4 border-blue-500 bg-blue-50 rounded-r-lg">
                  <div className="flex-1">
                    <h4 className="text-sm font-semibold text-gray-900 mb-1">{audit.title}</h4>
                    <div className="flex items-center space-x-2">
                      <span className={`px-2 py-0.5 text-xs font-semibold rounded-full ${typeInfo.color}`}>
                        {typeInfo.label}
                      </span>
                      <span className="text-xs text-gray-600">{formatDate(audit.date)}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Issues */}
          <div className="mt-6 pt-6 border-t border-gray-200">
            <h4 className="text-sm font-semibold text-gray-900 mb-3">Pendências</h4>
            <div className="space-y-3">
              {data.issues.map((issue) => {
                const severityInfo = getSeverityInfo(issue.severity);
                const SeverityIcon = severityInfo.icon;
                return (
                  <div key={issue.id} className="flex items-start space-x-3">
                    <div className={`p-1 rounded ${severityInfo.color}`}>
                      <SeverityIcon className="w-4 h-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900">{issue.title}</p>
                      <p className="text-xs text-gray-600 mt-0.5">{issue.description}</p>
                      <p className="text-xs text-gray-500 mt-1">Prazo: {formatDate(issue.dueDate)}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Export Options */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Exportar Relatórios</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button className="flex items-center justify-center px-4 py-3 bg-green-50 text-green-700 rounded-lg hover:bg-green-100 transition-colors font-medium">
            <Download className="w-5 h-5 mr-2" />
            Relatório LGPD
          </button>
          <button className="flex items-center justify-center px-4 py-3 bg-blue-50 text-blue-700 rounded-lg hover:bg-blue-100 transition-colors font-medium">
            <Download className="w-5 h-5 mr-2" />
            Relatório SENATRAN
          </button>
          <button className="flex items-center justify-center px-4 py-3 bg-purple-50 text-purple-700 rounded-lg hover:bg-purple-100 transition-colors font-medium">
            <Download className="w-5 h-5 mr-2" />
            Relatório ANPD
          </button>
        </div>
      </div>
    </div>
  );
};

export default Compliance;
