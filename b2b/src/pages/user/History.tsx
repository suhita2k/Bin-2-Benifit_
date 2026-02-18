import { useState } from 'react';
import { mockTransactions } from '../../data/mockData';
import { Calendar, Filter, Download, Recycle, MapPin, Clock, CheckCircle, XCircle, AlertCircle } from 'lucide-react';

export function History() {
  const [dateRange, setDateRange] = useState('week');
  const [statusFilter, setStatusFilter] = useState('all');

  const allTransactions = [
    ...mockTransactions,
    { id: 't7', userId: 'u1', binId: 'bin002', credits: 18, wasteType: 'Paper', weight: 1.8, timestamp: new Date('2024-12-16T11:30:00'), status: 'approved' as const },
    { id: 't8', userId: 'u1', binId: 'bin003', credits: 22, wasteType: 'Plastic', weight: 2.2, timestamp: new Date('2024-12-15T15:45:00'), status: 'rejected' as const },
    { id: 't9', userId: 'u1', binId: 'bin001', credits: 35, wasteType: 'E-Waste', weight: 3.5, timestamp: new Date('2024-12-14T09:00:00'), status: 'approved' as const },
  ];

  const filteredTransactions = allTransactions.filter(t => {
    if (statusFilter !== 'all' && t.status !== statusFilter) return false;
    return true;
  });

  const stats = {
    total: filteredTransactions.length,
    approved: filteredTransactions.filter(t => t.status === 'approved').length,
    pending: filteredTransactions.filter(t => t.status === 'pending').length,
    rejected: filteredTransactions.filter(t => t.status === 'rejected').length,
  };

  const statusIcons = {
    approved: <CheckCircle className="text-emerald-500" size={18} />,
    pending: <AlertCircle className="text-amber-500" size={18} />,
    rejected: <XCircle className="text-red-500" size={18} />,
  };

  const statusColors = {
    approved: 'bg-emerald-100 text-emerald-700',
    pending: 'bg-amber-100 text-amber-700',
    rejected: 'bg-red-100 text-red-700',
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Transaction History</h1>
          <p className="text-gray-500">View all your recycling activities and transactions</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-emerald-500 text-white rounded-xl hover:bg-emerald-600 transition-colors">
          <Download size={18} />
          Export Report
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
          <p className="text-gray-500 text-sm">Total Transactions</p>
          <p className="text-2xl font-bold text-gray-800">{stats.total}</p>
        </div>
        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
          <p className="text-gray-500 text-sm">Approved</p>
          <p className="text-2xl font-bold text-emerald-600">{stats.approved}</p>
        </div>
        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
          <p className="text-gray-500 text-sm">Pending</p>
          <p className="text-2xl font-bold text-amber-600">{stats.pending}</p>
        </div>
        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
          <p className="text-gray-500 text-sm">Rejected</p>
          <p className="text-2xl font-bold text-red-600">{stats.rejected}</p>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
        <div className="flex flex-col sm:flex-row gap-4">
          {/* Date Range */}
          <div className="flex items-center gap-2">
            <Calendar size={18} className="text-gray-500" />
            <select
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value)}
              className="px-3 py-2 rounded-lg border border-gray-200 focus:border-emerald-500 outline-none"
            >
              <option value="today">Today</option>
              <option value="week">This Week</option>
              <option value="month">This Month</option>
              <option value="year">This Year</option>
              <option value="all">All Time</option>
            </select>
          </div>

          {/* Status Filter */}
          <div className="flex items-center gap-2">
            <Filter size={18} className="text-gray-500" />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-3 py-2 rounded-lg border border-gray-200 focus:border-emerald-500 outline-none"
            >
              <option value="all">All Status</option>
              <option value="approved">Approved</option>
              <option value="pending">Pending</option>
              <option value="rejected">Rejected</option>
            </select>
          </div>
        </div>
      </div>

      {/* Transaction List */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600">Transaction</th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600">Waste Type</th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600">Weight</th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600">Credits</th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600">Date & Time</th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600">Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredTransactions.map((tx) => (
                <tr key={tx.id} className="border-t hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-emerald-100 rounded-xl flex items-center justify-center">
                        <Recycle className="text-emerald-600" size={20} />
                      </div>
                      <div>
                        <p className="font-medium text-gray-800">#{tx.id.toUpperCase()}</p>
                        <p className="text-xs text-gray-500 flex items-center gap-1">
                          <MapPin size={12} />
                          Bin {tx.binId}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="px-3 py-1 bg-gray-100 rounded-full text-sm font-medium">
                      {tx.wasteType}
                    </span>
                  </td>
                  <td className="px-6 py-4 font-medium">{tx.weight} kg</td>
                  <td className="px-6 py-4">
                    <span className="text-emerald-600 font-semibold">+{tx.credits} 🌿</span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-1 text-gray-500 text-sm">
                      <Clock size={14} />
                      {tx.timestamp.toLocaleDateString()} {tx.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium ${statusColors[tx.status]}`}>
                      {statusIcons[tx.status]}
                      {tx.status.charAt(0).toUpperCase() + tx.status.slice(1)}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="px-6 py-4 border-t flex items-center justify-between">
          <p className="text-sm text-gray-500">Showing {filteredTransactions.length} transactions</p>
          <div className="flex gap-2">
            <button className="px-4 py-2 border rounded-lg text-sm font-medium hover:bg-gray-50 disabled:opacity-50" disabled>
              Previous
            </button>
            <button className="px-4 py-2 bg-emerald-500 text-white rounded-lg text-sm font-medium hover:bg-emerald-600">
              1
            </button>
            <button className="px-4 py-2 border rounded-lg text-sm font-medium hover:bg-gray-50">
              2
            </button>
            <button className="px-4 py-2 border rounded-lg text-sm font-medium hover:bg-gray-50">
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
