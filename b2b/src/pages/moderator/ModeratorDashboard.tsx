import { StatCard } from '../../components/StatCard';
import { mockTransactions, mockAlerts, mockBins, weeklyData } from '../../data/mockData';
import { AlertTriangle, CheckCircle, XCircle, Clock, Trash2 } from 'lucide-react';
import { XAxis, YAxis, ResponsiveContainer, Tooltip, LineChart, Line } from 'recharts';

export function ModeratorDashboard() {
  const pendingTransactions = mockTransactions.filter(t => t.status === 'pending');
  const fraudAlerts = mockAlerts.filter(a => a.type === 'fraud' && !a.resolved);

  return (
    <div className="space-y-6">
      {/* Welcome */}
      <div className="bg-gradient-to-r from-blue-500 to-indigo-600 rounded-2xl p-6 text-white">
        <h1 className="text-2xl font-bold">Moderator Dashboard</h1>
        <p className="text-blue-100 mt-1">Monitor, verify, and maintain system integrity</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Pending Verifications"
          value={pendingTransactions.length}
          icon={Clock}
          color="orange"
        />
        <StatCard
          title="Fraud Alerts"
          value={fraudAlerts.length}
          icon={AlertTriangle}
          color="red"
        />
        <StatCard
          title="Verified Today"
          value={12}
          icon={CheckCircle}
          color="emerald"
          trend={8}
        />
        <StatCard
          title="Active Bins"
          value={mockBins.filter(b => b.status === 'active').length}
          icon={Trash2}
          color="blue"
        />
      </div>

      {/* Charts & Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Verification Trends */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <h3 className="font-bold text-gray-800 mb-4">Verification Trends</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={weeklyData}>
                <XAxis dataKey="day" axisLine={false} tickLine={false} fontSize={12} />
                <YAxis axisLine={false} tickLine={false} fontSize={12} />
                <Tooltip />
                <Line type="monotone" dataKey="users" stroke="#3B82F6" strokeWidth={2} dot={{ fill: '#3B82F6' }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Fraud Alerts */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-gray-800">Active Alerts</h3>
            <span className="text-xs bg-red-100 text-red-600 px-2 py-1 rounded-full">
              {fraudAlerts.length} unresolved
            </span>
          </div>
          <div className="space-y-3">
            {mockAlerts.slice(0, 4).map((alert) => (
              <div key={alert.id} className={`p-4 rounded-xl border-l-4 ${
                alert.priority === 'critical' ? 'bg-red-50 border-red-500' :
                alert.priority === 'high' ? 'bg-orange-50 border-orange-500' :
                'bg-yellow-50 border-yellow-500'
              }`}>
                <div className="flex items-start justify-between">
                  <div>
                    <p className="font-medium text-gray-800">{alert.message}</p>
                    <p className="text-xs text-gray-500 mt-1">
                      {alert.timestamp.toLocaleString()} • {alert.type.toUpperCase()}
                    </p>
                  </div>
                  <span className={`text-xs px-2 py-1 rounded-full font-medium ${
                    alert.priority === 'critical' ? 'bg-red-100 text-red-700' :
                    alert.priority === 'high' ? 'bg-orange-100 text-orange-700' :
                    'bg-yellow-100 text-yellow-700'
                  }`}>
                    {alert.priority}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Pending Verifications */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <h3 className="font-bold text-gray-800 mb-4">Pending Verifications</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left px-4 py-3 text-sm font-semibold text-gray-600">Transaction</th>
                <th className="text-left px-4 py-3 text-sm font-semibold text-gray-600">User</th>
                <th className="text-left px-4 py-3 text-sm font-semibold text-gray-600">Waste</th>
                <th className="text-left px-4 py-3 text-sm font-semibold text-gray-600">Credits</th>
                <th className="text-left px-4 py-3 text-sm font-semibold text-gray-600">Time</th>
                <th className="text-left px-4 py-3 text-sm font-semibold text-gray-600">Actions</th>
              </tr>
            </thead>
            <tbody>
              {mockTransactions.map((tx) => (
                <tr key={tx.id} className="border-t">
                  <td className="px-4 py-3 font-medium">#{tx.id.toUpperCase()}</td>
                  <td className="px-4 py-3">User {tx.userId}</td>
                  <td className="px-4 py-3">{tx.wasteType} ({tx.weight}kg)</td>
                  <td className="px-4 py-3 text-emerald-600 font-semibold">+{tx.credits}</td>
                  <td className="px-4 py-3 text-sm text-gray-500">{tx.timestamp.toLocaleTimeString()}</td>
                  <td className="px-4 py-3">
                    <div className="flex gap-2">
                      <button className="p-2 bg-emerald-100 text-emerald-600 rounded-lg hover:bg-emerald-200">
                        <CheckCircle size={16} />
                      </button>
                      <button className="p-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200">
                        <XCircle size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
