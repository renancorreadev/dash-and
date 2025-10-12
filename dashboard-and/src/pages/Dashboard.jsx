import { useEffect, useState } from 'react';
import { 
  TrendingUp, 
  Car, 
  Building2, 
  ShieldCheck, 
  Activity,
  AlertCircle,
  CheckCircle,
  Clock
} from 'lucide-react';
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simular carregamento de dados
    setTimeout(() => {
      setStats({
        totalTokens: 45678,
        tokensToday: 234,
        activeDetrans: 2,
        compliance: 98.5,
        monthlyData: [
          { month: 'Mai', tokens: 3200 },
          { month: 'Jun', tokens: 4100 },
          { month: 'Jul', tokens: 5300 },
          { month: 'Ago', tokens: 6800 },
          { month: 'Set', tokens: 8200 },
          { month: 'Out', tokens: 9500 }
        ],
        detranData: [
          { name: 'DETRAN-SP', value: 28450, color: '#3B82F6' },
          { name: 'DETRAN-RJ', value: 17228, color: '#10B981' }
        ],
        recentActivity: [
          { id: 1, type: 'success', message: 'Token NFT emitido - Placa ABC1D23', time: '2 min atrás', detran: 'DETRAN-SP' },
          { id: 2, type: 'success', message: 'Token NFT emitido - Placa XYZ9K87', time: '5 min atrás', detran: 'DETRAN-RJ' },
          { id: 3, type: 'info', message: 'Auditoria LGPD concluída com sucesso', time: '15 min atrás', detran: 'Sistema' },
          { id: 4, type: 'success', message: 'Token NFT emitido - Placa DEF4G56', time: '18 min atrás', detran: 'DETRAN-SP' },
          { id: 5, type: 'warning', message: 'Certificado próximo ao vencimento', time: '1 hora atrás', detran: 'Sistema' }
        ],
        alerts: [
          { id: 1, type: 'info', title: 'Atualização de Sistema', message: 'Nova versão disponível para deploy' },
          { id: 2, type: 'success', title: 'Backup Concluído', message: 'Backup automático realizado com sucesso' }
        ]
      });
      setLoading(false);
    }, 800);
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  const StatCard = ({ title, value, icon: Icon, trend, color }) => (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow duration-200">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-600">{title}</p>
          <p className="text-3xl font-bold text-gray-900 mt-2">{value}</p>
          {trend && (
            <div className="flex items-center mt-2 text-sm text-green-600">
              <TrendingUp className="w-4 h-4 mr-1" />
              <span>{trend}</span>
            </div>
          )}
        </div>
        <div className={`w-14 h-14 ${color} rounded-xl flex items-center justify-center`}>
          <Icon className="w-7 h-7 text-white" />
        </div>
      </div>
    </div>
  );

  const ActivityIcon = ({ type }) => {
    switch (type) {
      case 'success':
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'warning':
        return <AlertCircle className="w-5 h-5 text-yellow-500" />;
      case 'info':
        return <Activity className="w-5 h-5 text-blue-500" />;
      default:
        return <Clock className="w-5 h-5 text-gray-500" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Dashboard de Tokenização Veicular</h1>
        <p className="text-gray-600 mt-2">Monitoramento em tempo real da rede blockchain Hyperledger Besu</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total de Veículos Tokenizados"
          value={stats.totalTokens.toLocaleString('pt-BR')}
          icon={Car}
          trend="+12.5% este mês"
          color="bg-blue-600"
        />
        <StatCard
          title="Tokens Emitidos Hoje"
          value={stats.tokensToday}
          icon={Activity}
          trend="+8.2% vs ontem"
          color="bg-green-600"
        />
        <StatCard
          title="DETRANs Ativos"
          value={stats.activeDetrans}
          icon={Building2}
          color="bg-purple-600"
        />
        <StatCard
          title="Taxa de Conformidade"
          value={`${stats.compliance}%`}
          icon={ShieldCheck}
          trend="LGPD & SENATRAN"
          color="bg-emerald-600"
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Volume de Emplacamentos */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Volume de Emplacamentos</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={stats.monthlyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="month" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip 
                contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }}
              />
              <Legend />
              <Line 
                type="monotone" 
                dataKey="tokens" 
                stroke="#3B82F6" 
                strokeWidth={3}
                dot={{ fill: '#3B82F6', r: 5 }}
                activeDot={{ r: 7 }}
                name="Tokens Emitidos"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Distribuição por DETRAN */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Distribuição por DETRAN</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={stats.detranData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(1)}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {stats.detranData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }}
                formatter={(value) => value.toLocaleString('pt-BR')}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Activity and Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Activity */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Atividade Recente</h3>
          <div className="space-y-4">
            {stats.recentActivity.map((activity) => (
              <div key={activity.id} className="flex items-start space-x-3 p-3 hover:bg-gray-50 rounded-lg transition-colors">
                <ActivityIcon type={activity.type} />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900">{activity.message}</p>
                  <div className="flex items-center mt-1 space-x-2">
                    <span className="text-xs text-gray-500">{activity.time}</span>
                    <span className="text-xs text-gray-400">•</span>
                    <span className="text-xs font-medium text-blue-600">{activity.detran}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Alerts */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Alertas do Sistema</h3>
          <div className="space-y-4">
            {stats.alerts.map((alert) => (
              <div key={alert.id} className={`p-4 rounded-lg border-l-4 ${
                alert.type === 'success' ? 'bg-green-50 border-green-500' : 'bg-blue-50 border-blue-500'
              }`}>
                <h4 className="text-sm font-semibold text-gray-900">{alert.title}</h4>
                <p className="text-xs text-gray-600 mt-1">{alert.message}</p>
              </div>
            ))}
          </div>

          {/* Network Status */}
          <div className="mt-6 pt-6 border-t border-gray-200">
            <h4 className="text-sm font-semibold text-gray-900 mb-3">Status da Rede</h4>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs text-gray-600">Blockchain</span>
                <span className="flex items-center text-xs font-medium text-green-600">
                  <span className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></span>
                  Online
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-gray-600">Oracle Cloud</span>
                <span className="flex items-center text-xs font-medium text-green-600">
                  <span className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></span>
                  Operacional
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-gray-600">API Gateway</span>
                <span className="flex items-center text-xs font-medium text-green-600">
                  <span className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></span>
                  Ativo
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
