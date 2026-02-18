import { useState } from 'react';
import { mockBins, mockRewards, weeklyData } from '../../data/mockData';
import { 
  Search, Plus, Edit2, Trash2, MapPin, Settings, Shield, 
  Eye, Download, Filter, CheckCircle, Activity,
  Wallet, Gift, Database, Server, AlertTriangle
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip, LineChart, Line, AreaChart, Area } from 'recharts';

interface AdminPagesProps {
  page: string;
}

export function AdminPages({ page }: AdminPagesProps) {
  const [searchTerm, setSearchTerm] = useState('');

  if (page === 'users') {
    const users = [
      { id: 'u1', name: 'Aarav Kumar', email: 'aarav@email.com', role: 'user', credits: 2450, status: 'active' },
      { id: 'u2', name: 'Priya Sharma', email: 'priya@email.com', role: 'user', credits: 1890, status: 'active' },
      { id: 'u3', name: 'Raj Patel', email: 'raj@email.com', role: 'collector', credits: 0, status: 'active' },
      { id: 'u4', name: 'Meera Singh', email: 'meera@email.com', role: 'moderator', credits: 0, status: 'active' },
      { id: 'u5', name: 'Vikram Rao', email: 'vikram@email.com', role: 'user', credits: 890, status: 'suspended' },
    ];

    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">User Management</h1>
            <p className="text-gray-500">Manage all system users and roles</p>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-purple-500 text-white rounded-xl">
            <Plus size={18} /> Add User
          </button>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-4 border-b flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Search users..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-200 focus:border-purple-500 outline-none"
              />
            </div>
            <select className="px-4 py-2 rounded-lg border border-gray-200">
              <option>All Roles</option>
              <option>User</option>
              <option>Moderator</option>
              <option>Collector</option>
              <option>Admin</option>
            </select>
            <select className="px-4 py-2 rounded-lg border border-gray-200">
              <option>All Status</option>
              <option>Active</option>
              <option>Suspended</option>
            </select>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600">User</th>
                  <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600">Role</th>
                  <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600">Credits</th>
                  <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600">Status</th>
                  <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600">Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr key={user.id} className="border-t hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                          <span className="text-purple-600 font-bold">{user.name.charAt(0)}</span>
                        </div>
                        <div>
                          <p className="font-medium text-gray-800">{user.name}</p>
                          <p className="text-sm text-gray-500">{user.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        user.role === 'admin' ? 'bg-purple-100 text-purple-700' :
                        user.role === 'moderator' ? 'bg-blue-100 text-blue-700' :
                        user.role === 'collector' ? 'bg-orange-100 text-orange-700' :
                        'bg-emerald-100 text-emerald-700'
                      }`}>
                        {user.role.charAt(0).toUpperCase() + user.role.slice(1)}
                      </span>
                    </td>
                    <td className="px-6 py-4 font-medium">{user.credits} 🌿</td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        user.status === 'active' ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'
                      }`}>
                        {user.status.charAt(0).toUpperCase() + user.status.slice(1)}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex gap-2">
                        <button className="p-2 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200">
                          <Eye size={16} />
                        </button>
                        <button className="p-2 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200">
                          <Edit2 size={16} />
                        </button>
                        <button className="p-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200">
                          <Trash2 size={16} />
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

  if (page === 'bins') {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">Bin Management</h1>
            <p className="text-gray-500">Monitor and manage all EcoBins</p>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-purple-500 text-white rounded-xl">
            <Plus size={18} /> Add Bin
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4">
            <p className="text-3xl font-bold text-emerald-700">{mockBins.filter(b => b.status === 'active').length}</p>
            <p className="text-emerald-600">Active Bins</p>
          </div>
          <div className="bg-red-50 border border-red-200 rounded-2xl p-4">
            <p className="text-3xl font-bold text-red-700">{mockBins.filter(b => b.fillLevel >= 80).length}</p>
            <p className="text-red-600">Full Bins</p>
          </div>
          <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4">
            <p className="text-3xl font-bold text-amber-700">{mockBins.filter(b => b.status === 'maintenance').length}</p>
            <p className="text-amber-600">Maintenance</p>
          </div>
          <div className="bg-gray-50 border border-gray-200 rounded-2xl p-4">
            <p className="text-3xl font-bold text-gray-700">{mockBins.filter(b => b.status === 'offline').length}</p>
            <p className="text-gray-600">Offline</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600">Bin</th>
                  <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600">Location</th>
                  <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600">Type</th>
                  <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600">Fill Level</th>
                  <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600">Status</th>
                  <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600">Actions</th>
                </tr>
              </thead>
              <tbody>
                {mockBins.map((bin) => (
                  <tr key={bin.id} className="border-t hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                          bin.fillLevel >= 80 ? 'bg-red-100' : 'bg-emerald-100'
                        }`}>
                          <MapPin className={bin.fillLevel >= 80 ? 'text-red-600' : 'text-emerald-600'} size={20} />
                        </div>
                        <div>
                          <p className="font-medium text-gray-800">{bin.name}</p>
                          <p className="text-xs text-gray-500">#{bin.id}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">{bin.location.address}</td>
                    <td className="px-6 py-4">
                      <span className="px-2 py-1 bg-gray-100 rounded-full text-xs font-medium">
                        {bin.wasteType}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <div className="w-24 h-2 bg-gray-200 rounded-full overflow-hidden">
                          <div 
                            className={`h-full rounded-full ${
                              bin.fillLevel >= 80 ? 'bg-red-500' :
                              bin.fillLevel >= 50 ? 'bg-amber-500' : 'bg-emerald-500'
                            }`}
                            style={{ width: `${bin.fillLevel}%` }}
                          ></div>
                        </div>
                        <span className="text-sm font-medium">{bin.fillLevel}%</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        bin.status === 'active' ? 'bg-emerald-100 text-emerald-700' :
                        bin.status === 'maintenance' ? 'bg-amber-100 text-amber-700' :
                        bin.status === 'full' ? 'bg-red-100 text-red-700' :
                        'bg-gray-100 text-gray-700'
                      }`}>
                        {bin.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex gap-2">
                        <button className="p-2 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200">
                          <Eye size={16} />
                        </button>
                        <button className="p-2 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200">
                          <Edit2 size={16} />
                        </button>
                        <button className="p-2 bg-purple-100 text-purple-600 rounded-lg hover:bg-purple-200">
                          <Settings size={16} />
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

  if (page === 'rewards') {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">Rewards Management</h1>
            <p className="text-gray-500">Manage reward catalog and redemptions</p>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-purple-500 text-white rounded-xl">
            <Plus size={18} /> Add Reward
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {mockRewards.slice(0, 4).map((reward) => (
            <div key={reward.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="h-24 bg-gradient-to-br from-purple-50 to-violet-50 flex items-center justify-center">
                <span className="text-5xl">{reward.image}</span>
              </div>
              <div className="p-4">
                <h3 className="font-bold text-gray-800">{reward.name}</h3>
                <p className="text-sm text-gray-500">{reward.partner}</p>
                <div className="flex items-center justify-between mt-3">
                  <span className="text-purple-600 font-bold">{reward.creditCost} 🌿</span>
                  <span className="text-xs text-gray-500">Stock: {reward.stock}</span>
                </div>
                <div className="flex gap-2 mt-3">
                  <button className="flex-1 py-2 bg-gray-100 text-gray-600 rounded-lg text-sm hover:bg-gray-200">
                    Edit
                  </button>
                  <button className="flex-1 py-2 bg-purple-500 text-white rounded-lg text-sm hover:bg-purple-600">
                    View
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <h3 className="font-bold text-gray-800 mb-4">Recent Redemptions</h3>
          <div className="space-y-3">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center">
                    <Gift className="text-purple-600" size={20} />
                  </div>
                  <div>
                    <p className="font-medium text-gray-800">Amazon Gift Card ₹100</p>
                    <p className="text-xs text-gray-500">User #u{i} • Dec 20, 2024</p>
                  </div>
                </div>
                <span className="text-purple-600 font-semibold">-500 🌿</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (page === 'credits') {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Credit System</h1>
          <p className="text-gray-500">Manage credit policies and economy</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-6">
            <Wallet className="text-emerald-600 mb-2" size={32} />
            <p className="text-3xl font-bold text-emerald-700">1.2M</p>
            <p className="text-emerald-600">Total Credits Issued</p>
          </div>
          <div className="bg-purple-50 border border-purple-200 rounded-2xl p-6">
            <Gift className="text-purple-600 mb-2" size={32} />
            <p className="text-3xl font-bold text-purple-700">450K</p>
            <p className="text-purple-600">Credits Redeemed</p>
          </div>
          <div className="bg-blue-50 border border-blue-200 rounded-2xl p-6">
            <Activity className="text-blue-600 mb-2" size={32} />
            <p className="text-3xl font-bold text-blue-700">750K</p>
            <p className="text-blue-600">Credits in Circulation</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <h3 className="font-bold text-gray-800 mb-4">Credit Policies</h3>
            <div className="space-y-4">
              {[
                { waste: 'Plastic', rate: '10 credits/kg' },
                { waste: 'Paper', rate: '8 credits/kg' },
                { waste: 'Glass', rate: '12 credits/kg' },
                { waste: 'Metal', rate: '15 credits/kg' },
                { waste: 'Organic', rate: '5 credits/kg' },
                { waste: 'E-Waste', rate: '20 credits/kg' },
              ].map((policy) => (
                <div key={policy.waste} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                  <span className="font-medium text-gray-800">{policy.waste}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-emerald-600 font-semibold">{policy.rate}</span>
                    <button className="p-1 hover:bg-gray-200 rounded">
                      <Edit2 size={14} className="text-gray-400" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <h3 className="font-bold text-gray-800 mb-4">Credit Flow</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={weeklyData}>
                  <defs>
                    <linearGradient id="creditGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="day" axisLine={false} tickLine={false} />
                  <YAxis axisLine={false} tickLine={false} />
                  <Tooltip />
                  <Area type="monotone" dataKey="credits" stroke="#8B5CF6" fill="url(#creditGradient)" strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (page === 'analytics') {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">System Analytics</h1>
            <p className="text-gray-500">Comprehensive platform analytics</p>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-purple-500 text-white rounded-xl">
            <Download size={18} /> Export
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <h3 className="font-bold text-gray-800 mb-4">User Growth</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={weeklyData}>
                  <XAxis dataKey="day" axisLine={false} tickLine={false} />
                  <YAxis axisLine={false} tickLine={false} />
                  <Tooltip />
                  <Line type="monotone" dataKey="users" stroke="#8B5CF6" strokeWidth={2} dot={{ fill: '#8B5CF6' }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <h3 className="font-bold text-gray-800 mb-4">Waste Collection</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={weeklyData}>
                  <XAxis dataKey="day" axisLine={false} tickLine={false} />
                  <YAxis axisLine={false} tickLine={false} />
                  <Tooltip />
                  <Bar dataKey="waste" fill="#10B981" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <h3 className="font-bold text-gray-800 mb-4">Key Metrics</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: 'Active Users', value: '12,458', change: '+12%' },
              { label: 'Collections/Day', value: '156', change: '+8%' },
              { label: 'Avg Response', value: '45 min', change: '-15%' },
              { label: 'User Satisfaction', value: '94%', change: '+3%' },
            ].map((metric, i) => (
              <div key={i} className="p-4 bg-gray-50 rounded-xl">
                <p className="text-sm text-gray-500">{metric.label}</p>
                <p className="text-2xl font-bold text-gray-800 mt-1">{metric.value}</p>
                <p className={`text-sm ${metric.change.startsWith('+') ? 'text-emerald-600' : 'text-blue-600'}`}>
                  {metric.change}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (page === 'logs') {
    const logs = [
      { time: '14:32:15', type: 'info', message: 'User u1234 logged in successfully', source: 'Auth Service' },
      { time: '14:31:42', type: 'success', message: 'Transaction T5678 approved', source: 'Credit System' },
      { time: '14:30:18', type: 'warning', message: 'Bin bin003 fill level exceeded 90%', source: 'IoT Gateway' },
      { time: '14:28:55', type: 'error', message: 'Failed to sync bin bin006 status', source: 'IoT Gateway' },
      { time: '14:25:33', type: 'info', message: 'Daily backup completed successfully', source: 'Database' },
      { time: '14:22:11', type: 'success', message: 'Collector c1 completed task task123', source: 'Task Manager' },
    ];

    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">System Logs</h1>
            <p className="text-gray-500">Real-time system activity logs</p>
          </div>
          <div className="flex gap-2">
            <button className="px-4 py-2 bg-gray-100 rounded-lg flex items-center gap-2">
              <Filter size={16} /> Filter
            </button>
            <button className="px-4 py-2 bg-purple-500 text-white rounded-lg flex items-center gap-2">
              <Download size={16} /> Export
            </button>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-4 border-b bg-gray-900 text-gray-300 font-mono text-sm">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500"></div>
              <div className="w-3 h-3 rounded-full bg-amber-500"></div>
              <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
              <span className="ml-2">System Logs - Live</span>
            </div>
          </div>
          <div className="bg-gray-900 p-4 max-h-[500px] overflow-y-auto font-mono text-sm">
            {logs.map((log, i) => (
              <div key={i} className="flex items-start gap-4 py-2 border-b border-gray-800">
                <span className="text-gray-500 whitespace-nowrap">{log.time}</span>
                <span className={`px-2 py-0.5 rounded text-xs font-bold uppercase ${
                  log.type === 'error' ? 'bg-red-500/20 text-red-400' :
                  log.type === 'warning' ? 'bg-amber-500/20 text-amber-400' :
                  log.type === 'success' ? 'bg-emerald-500/20 text-emerald-400' :
                  'bg-blue-500/20 text-blue-400'
                }`}>
                  {log.type}
                </span>
                <span className="text-gray-300 flex-1">{log.message}</span>
                <span className="text-gray-600 text-xs">[{log.source}]</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (page === 'settings') {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">System Settings</h1>
          <p className="text-gray-500">Configure platform settings and preferences</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
              <Server size={20} /> System Configuration
            </h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                <div>
                  <p className="font-medium text-gray-800">Maintenance Mode</p>
                  <p className="text-xs text-gray-500">Disable access for maintenance</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" />
                  <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-checked:after:translate-x-full peer-checked:bg-purple-500 after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all"></div>
                </label>
              </div>
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                <div>
                  <p className="font-medium text-gray-800">Auto Backup</p>
                  <p className="text-xs text-gray-500">Daily automatic backups</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" defaultChecked />
                  <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-checked:after:translate-x-full peer-checked:bg-purple-500 after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all"></div>
                </label>
              </div>
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                <div>
                  <p className="font-medium text-gray-800">Debug Mode</p>
                  <p className="text-xs text-gray-500">Enable verbose logging</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" />
                  <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-checked:after:translate-x-full peer-checked:bg-purple-500 after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all"></div>
                </label>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
              <Shield size={20} /> Security Settings
            </h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                <div>
                  <p className="font-medium text-gray-800">Two-Factor Auth</p>
                  <p className="text-xs text-gray-500">Require 2FA for admin access</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" defaultChecked />
                  <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-checked:after:translate-x-full peer-checked:bg-purple-500 after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all"></div>
                </label>
              </div>
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                <div>
                  <p className="font-medium text-gray-800">Session Timeout</p>
                  <p className="text-xs text-gray-500">Auto logout after inactivity</p>
                </div>
                <select className="px-3 py-1 rounded-lg border border-gray-200 text-sm">
                  <option>15 minutes</option>
                  <option>30 minutes</option>
                  <option>1 hour</option>
                </select>
              </div>
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                <div>
                  <p className="font-medium text-gray-800">IP Whitelist</p>
                  <p className="text-xs text-gray-500">Restrict admin access by IP</p>
                </div>
                <button className="px-3 py-1 bg-purple-100 text-purple-600 rounded-lg text-sm">
                  Configure
                </button>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
              <Database size={20} /> Database
            </h3>
            <div className="space-y-4">
              <div className="p-4 bg-emerald-50 rounded-xl">
                <div className="flex items-center justify-between">
                  <span className="text-emerald-700">Connection Status</span>
                  <span className="flex items-center gap-2 text-emerald-600">
                    <CheckCircle size={16} /> Connected
                  </span>
                </div>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Database Size</span>
                <span className="font-medium">2.4 GB</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Last Backup</span>
                <span className="font-medium">Today, 02:00 AM</span>
              </div>
              <button className="w-full py-2 bg-purple-500 text-white rounded-lg">
                Backup Now
              </button>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
              <AlertTriangle size={20} /> Danger Zone
            </h3>
            <div className="space-y-4">
              <div className="p-4 bg-red-50 border border-red-200 rounded-xl">
                <p className="font-medium text-red-800">Clear All Logs</p>
                <p className="text-xs text-red-600 mb-3">This action cannot be undone</p>
                <button className="px-4 py-2 bg-red-500 text-white rounded-lg text-sm">
                  Clear Logs
                </button>
              </div>
              <div className="p-4 bg-red-50 border border-red-200 rounded-xl">
                <p className="font-medium text-red-800">Reset System</p>
                <p className="text-xs text-red-600 mb-3">Reset all settings to default</p>
                <button className="px-4 py-2 bg-red-500 text-white rounded-lg text-sm">
                  Reset
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return null;
}
