import { StatCard } from '../../components/StatCard';
import { mockBins, mockTransactions, weeklyData, monthlyStats, wasteTypeData } from '../../data/mockData';
import { Users, Trash2, Wallet, Recycle, Activity, AlertTriangle, Settings } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip, PieChart, Pie, Cell, AreaChart, Area } from 'recharts';

export function AdminDashboard() {
  const totalCredits = mockTransactions.reduce((acc, t) => acc + t.credits, 0);
  const totalWaste = mockTransactions.reduce((acc, t) => acc + t.weight, 0);

  const systemHealth = [
    { name: 'API', status: 'healthy', uptime: '99.9%' },
    { name: 'Database', status: 'healthy', uptime: '99.8%' },
    { name: 'IoT Gateway', status: 'warning', uptime: '98.5%' },
    { name: 'Auth Service', status: 'healthy', uptime: '99.99%' },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-500 to-violet-600 rounded-2xl p-6 text-white">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold">Admin Dashboard</h1>
            <p className="text-purple-100">System overview and management controls</p>
          </div>
          <div className="flex items-center gap-4">
            <button className="flex items-center gap-2 px-4 py-2 bg-white/20 rounded-xl hover:bg-white/30">
              <Activity size={18} />
              System Health
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-white/20 rounded-xl hover:bg-white/30">
              <Settings size={18} />
              Settings
            </button>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Users"
          value="12,458"
          icon={Users}
          color="purple"
          trend={12}
        />
        <StatCard
          title="Active Bins"
          value={mockBins.length}
          icon={Trash2}
          color="blue"
          trend={5}
        />
        <StatCard
          title="Credits Issued"
          value={`${(totalCredits * 100).toLocaleString()}`}
          icon={Wallet}
          color="emerald"
          trend={18}
        />
        <StatCard
          title="Waste Collected"
          value={`${(totalWaste * 50).toFixed(0)} kg`}
          icon={Recycle}
          color="orange"
          trend={22}
        />
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Monthly Trends */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <h3 className="font-bold text-gray-800 mb-4">Monthly Performance</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={monthlyStats}>
                <defs>
                  <linearGradient id="colorCollected" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorRecycled" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10B981" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#10B981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="month" axisLine={false} tickLine={false} fontSize={12} />
                <YAxis axisLine={false} tickLine={false} fontSize={12} />
                <Tooltip />
                <Area type="monotone" dataKey="collected" stroke="#8B5CF6" fillOpacity={1} fill="url(#colorCollected)" strokeWidth={2} />
                <Area type="monotone" dataKey="recycled" stroke="#10B981" fillOpacity={1} fill="url(#colorRecycled)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <div className="flex items-center justify-center gap-6 mt-4">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-purple-500"></div>
              <span className="text-sm text-gray-600">Collected</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
              <span className="text-sm text-gray-600">Recycled</span>
            </div>
          </div>
        </div>

        {/* Waste Distribution */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <h3 className="font-bold text-gray-800 mb-4">Waste Distribution</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={wasteTypeData}
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  dataKey="value"
                  label={({ name, percent }) => `${name} ${((percent || 0) * 100).toFixed(0)}%`}
                  labelLine={false}
                >
                  {wasteTypeData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Credits Flow */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <h3 className="font-bold text-gray-800 mb-4">Weekly Credits Flow</h3>
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklyData}>
                <XAxis dataKey="day" axisLine={false} tickLine={false} fontSize={12} />
                <YAxis axisLine={false} tickLine={false} fontSize={12} hide />
                <Tooltip />
                <Bar dataKey="credits" fill="#8B5CF6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* System Health */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <h3 className="font-bold text-gray-800 mb-4">System Health</h3>
          <div className="space-y-3">
            {systemHealth.map((service) => (
              <div key={service.name} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                <div className="flex items-center gap-3">
                  <div className={`w-3 h-3 rounded-full ${
                    service.status === 'healthy' ? 'bg-emerald-500' : 'bg-amber-500'
                  }`}></div>
                  <span className="font-medium">{service.name}</span>
                </div>
                <span className="text-sm text-gray-500">{service.uptime}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Stats */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <h3 className="font-bold text-gray-800 mb-4">Quick Stats</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-gray-600">Active Collectors</span>
              <span className="font-bold text-gray-800">24</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-600">Pending Rewards</span>
              <span className="font-bold text-gray-800">156</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-600">Today's Collections</span>
              <span className="font-bold text-gray-800">89</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-600">Fraud Alerts</span>
              <span className="font-bold text-red-600">3</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-600">API Requests (24h)</span>
              <span className="font-bold text-gray-800">45.2K</span>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Activity & Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Transactions */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <h3 className="font-bold text-gray-800 mb-4">Recent Transactions</h3>
          <div className="space-y-3">
            {mockTransactions.slice(0, 5).map((tx) => (
              <div key={tx.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                    <Recycle className="text-purple-600" size={20} />
                  </div>
                  <div>
                    <p className="font-medium text-gray-800">{tx.wasteType}</p>
                    <p className="text-xs text-gray-500">User {tx.userId} • {tx.weight}kg</p>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-emerald-600 font-semibold">+{tx.credits}</span>
                  <p className="text-xs text-gray-400">{tx.timestamp.toLocaleTimeString()}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* System Alerts */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <h3 className="font-bold text-gray-800 mb-4">System Alerts</h3>
          <div className="space-y-3">
            <div className="p-4 bg-red-50 border-l-4 border-red-500 rounded-r-xl">
              <div className="flex items-start gap-3">
                <AlertTriangle className="text-red-500 mt-1" size={20} />
                <div>
                  <p className="font-medium text-red-800">Critical: Bin Overflow Detected</p>
                  <p className="text-sm text-red-600">Mall Plaza bin exceeds 95% capacity</p>
                  <p className="text-xs text-red-400 mt-1">2 minutes ago</p>
                </div>
              </div>
            </div>
            <div className="p-4 bg-amber-50 border-l-4 border-amber-500 rounded-r-xl">
              <div className="flex items-start gap-3">
                <AlertTriangle className="text-amber-500 mt-1" size={20} />
                <div>
                  <p className="font-medium text-amber-800">Warning: IoT Gateway Latency</p>
                  <p className="text-sm text-amber-600">Response time exceeds 500ms threshold</p>
                  <p className="text-xs text-amber-400 mt-1">15 minutes ago</p>
                </div>
              </div>
            </div>
            <div className="p-4 bg-blue-50 border-l-4 border-blue-500 rounded-r-xl">
              <div className="flex items-start gap-3">
                <Activity className="text-blue-500 mt-1" size={20} />
                <div>
                  <p className="font-medium text-blue-800">Info: Daily Backup Completed</p>
                  <p className="text-sm text-blue-600">All databases backed up successfully</p>
                  <p className="text-xs text-blue-400 mt-1">1 hour ago</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
