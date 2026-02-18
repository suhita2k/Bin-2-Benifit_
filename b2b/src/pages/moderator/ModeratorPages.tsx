import { mockTransactions, mockAlerts, weeklyData } from '../../data/mockData';
import { Shield, CheckCircle, XCircle, AlertTriangle, Search, Filter, Download, Eye, BarChart3, FileText, Users, MapPin } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip } from 'recharts';

interface ModeratorPagesProps {
  page: string;
}

export function ModeratorPages({ page }: ModeratorPagesProps) {
  const fraudAlerts = mockAlerts.filter(a => a.type === 'fraud');

  if (page === 'verification') {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">Transaction Verification</h1>
            <p className="text-gray-500">Review and verify user transactions</p>
          </div>
          <div className="flex gap-2">
            <button className="flex items-center gap-2 px-4 py-2 bg-blue-500 text-white rounded-xl">
              <Filter size={18} /> Filters
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-emerald-500 text-white rounded-xl">
              <CheckCircle size={18} /> Approve All
            </button>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-4 border-b flex items-center gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Search transactions..."
                className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-200 focus:border-blue-500 outline-none"
              />
            </div>
            <select className="px-4 py-2 rounded-lg border border-gray-200">
              <option>All Status</option>
              <option>Pending</option>
              <option>Approved</option>
              <option>Rejected</option>
            </select>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600">ID</th>
                  <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600">User</th>
                  <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600">Bin</th>
                  <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600">Waste</th>
                  <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600">Credits</th>
                  <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600">Time</th>
                  <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600">Actions</th>
                </tr>
              </thead>
              <tbody>
                {mockTransactions.map((tx) => (
                  <tr key={tx.id} className="border-t hover:bg-gray-50">
                    <td className="px-6 py-4 font-mono text-sm">#{tx.id.toUpperCase()}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                          <Users className="text-blue-600" size={14} />
                        </div>
                        <span>User {tx.userId}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="flex items-center gap-1 text-gray-600">
                        <MapPin size={14} /> {tx.binId}
                      </span>
                    </td>
                    <td className="px-6 py-4">{tx.wasteType} ({tx.weight}kg)</td>
                    <td className="px-6 py-4 text-emerald-600 font-semibold">+{tx.credits} 🌿</td>
                    <td className="px-6 py-4 text-sm text-gray-500">{tx.timestamp.toLocaleString()}</td>
                    <td className="px-6 py-4">
                      <div className="flex gap-2">
                        <button className="p-2 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200">
                          <Eye size={16} />
                        </button>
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

  if (page === 'fraud') {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Fraud Monitoring</h1>
          <p className="text-gray-500">Detect and investigate suspicious activities</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-red-50 border border-red-200 rounded-2xl p-6">
            <AlertTriangle className="text-red-500 mb-2" size={32} />
            <p className="text-3xl font-bold text-red-700">{fraudAlerts.length}</p>
            <p className="text-red-600">Active Fraud Alerts</p>
          </div>
          <div className="bg-amber-50 border border-amber-200 rounded-2xl p-6">
            <Shield className="text-amber-500 mb-2" size={32} />
            <p className="text-3xl font-bold text-amber-700">12</p>
            <p className="text-amber-600">Under Investigation</p>
          </div>
          <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-6">
            <CheckCircle className="text-emerald-500 mb-2" size={32} />
            <p className="text-3xl font-bold text-emerald-700">45</p>
            <p className="text-emerald-600">Resolved This Month</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <h3 className="font-bold text-gray-800 mb-4">Suspicious Activities</h3>
          <div className="space-y-4">
            {[
              { type: 'Multiple Scans', user: 'User #u42', detail: '15 scans in 5 minutes', risk: 'high' },
              { type: 'Location Mismatch', user: 'User #u78', detail: 'GPS location differs from bin', risk: 'medium' },
              { type: 'Unusual Weight', user: 'User #u123', detail: '50kg plastic in single scan', risk: 'high' },
              { type: 'Rapid Credit Claim', user: 'User #u99', detail: '5000 credits in 1 hour', risk: 'critical' },
            ].map((item, i) => (
              <div key={i} className={`p-4 rounded-xl border-l-4 ${
                item.risk === 'critical' ? 'bg-red-50 border-red-500' :
                item.risk === 'high' ? 'bg-orange-50 border-orange-500' :
                'bg-yellow-50 border-yellow-500'
              }`}>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-gray-800">{item.type}</p>
                    <p className="text-sm text-gray-600">{item.user} • {item.detail}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${
                      item.risk === 'critical' ? 'bg-red-100 text-red-700' :
                      item.risk === 'high' ? 'bg-orange-100 text-orange-700' :
                      'bg-yellow-100 text-yellow-700'
                    }`}>{item.risk}</span>
                    <button className="px-4 py-2 bg-blue-500 text-white rounded-lg text-sm">
                      Investigate
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (page === 'analytics') {
    const zoneData = [
      { zone: 'Zone A', transactions: 450, waste: 2250 },
      { zone: 'Zone B', transactions: 320, waste: 1600 },
      { zone: 'Zone C', transactions: 280, waste: 1400 },
      { zone: 'Zone D', transactions: 180, waste: 900 },
    ];

    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">Area Analytics</h1>
            <p className="text-gray-500">Zone-wise performance metrics</p>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-blue-500 text-white rounded-xl">
            <Download size={18} /> Export Report
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <h3 className="font-bold text-gray-800 mb-4">Weekly Transactions</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={weeklyData}>
                  <XAxis dataKey="day" axisLine={false} tickLine={false} />
                  <YAxis axisLine={false} tickLine={false} />
                  <Tooltip />
                  <Bar dataKey="users" fill="#3B82F6" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <h3 className="font-bold text-gray-800 mb-4">Zone Performance</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={zoneData} layout="vertical">
                  <XAxis type="number" axisLine={false} tickLine={false} />
                  <YAxis dataKey="zone" type="category" axisLine={false} tickLine={false} />
                  <Tooltip />
                  <Bar dataKey="transactions" fill="#10B981" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (page === 'reports') {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">Reports</h1>
            <p className="text-gray-500">Generate and download system reports</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            { title: 'Daily Summary', icon: FileText, description: 'Overview of daily operations', type: 'daily' },
            { title: 'Weekly Analytics', icon: BarChart3, description: 'Detailed weekly metrics', type: 'weekly' },
            { title: 'Fraud Report', icon: Shield, description: 'Security and fraud analysis', type: 'fraud' },
            { title: 'User Activity', icon: Users, description: 'User engagement report', type: 'users' },
            { title: 'Bin Status', icon: MapPin, description: 'Bin health and collection', type: 'bins' },
            { title: 'Custom Report', icon: FileText, description: 'Build your own report', type: 'custom' },
          ].map((report) => {
            const Icon = report.icon;
            return (
              <div key={report.type} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-4">
                  <Icon className="text-blue-600" size={24} />
                </div>
                <h3 className="font-bold text-gray-800">{report.title}</h3>
                <p className="text-sm text-gray-500 mt-1">{report.description}</p>
                <button className="mt-4 w-full py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 flex items-center justify-center gap-2">
                  <Download size={16} /> Generate
                </button>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  return null;
}
