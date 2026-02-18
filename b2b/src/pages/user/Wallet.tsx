import { useState } from 'react';
import { useAuthStore } from '../../store/authStore';
import { mockTransactions } from '../../data/mockData';
import { Wallet as WalletIcon, TrendingUp, ArrowUpRight, ArrowDownRight, Filter, Calendar, Recycle, Gift } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, Tooltip } from 'recharts';

export function Wallet() {
  const { user } = useAuthStore();
  const [filter, setFilter] = useState<'all' | 'earned' | 'spent'>('all');

  if (!user) return null;

  const transactions = mockTransactions.filter(t => t.userId === user.id || t.userId === 'u1');
  
  const balanceHistory = [
    { date: 'Dec 15', balance: 2100 },
    { date: 'Dec 16', balance: 2150 },
    { date: 'Dec 17', balance: 2250 },
    { date: 'Dec 18', balance: 2320 },
    { date: 'Dec 19', balance: 2380 },
    { date: 'Dec 20', balance: 2450 },
  ];

  const stats = {
    totalEarned: 3200,
    totalSpent: 750,
    thisMonth: 450,
    lastMonth: 380,
  };

  return (
    <div className="space-y-6">
      {/* Wallet Card */}
      <div className="bg-gradient-to-br from-emerald-500 via-green-500 to-teal-600 rounded-2xl p-6 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-48 h-48 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/10 rounded-full translate-y-1/2 -translate-x-1/2"></div>
        
        <div className="relative z-10">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                <WalletIcon size={24} />
              </div>
              <div>
                <p className="text-emerald-100 text-sm">Green Wallet</p>
                <p className="font-semibold">{user.name}</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-emerald-100 text-sm">Available Balance</p>
              <p className="text-3xl font-bold">{user.credits.toLocaleString()} 🌿</p>
            </div>
          </div>
          
          <div className="grid grid-cols-3 gap-4 pt-4 border-t border-white/20">
            <div>
              <p className="text-emerald-100 text-xs">Total Earned</p>
              <p className="font-semibold text-lg">{stats.totalEarned}</p>
            </div>
            <div>
              <p className="text-emerald-100 text-xs">Total Spent</p>
              <p className="font-semibold text-lg">{stats.totalSpent}</p>
            </div>
            <div>
              <p className="text-emerald-100 text-xs">This Month</p>
              <p className="font-semibold text-lg flex items-center gap-1">
                {stats.thisMonth}
                <TrendingUp size={14} className="text-emerald-200" />
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Balance Chart */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <h3 className="font-bold text-gray-800 mb-4">Balance History</h3>
        <div className="h-48">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={balanceHistory}>
              <XAxis dataKey="date" axisLine={false} tickLine={false} fontSize={12} />
              <YAxis axisLine={false} tickLine={false} fontSize={12} hide />
              <Tooltip 
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
              />
              <Line 
                type="monotone" 
                dataKey="balance" 
                stroke="#10B981" 
                strokeWidth={3}
                dot={{ fill: '#10B981', strokeWidth: 2 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Transaction History */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold text-gray-800">Transaction History</h3>
          <div className="flex items-center gap-2">
            <button className="p-2 hover:bg-gray-100 rounded-lg">
              <Calendar size={18} className="text-gray-500" />
            </button>
            <button className="p-2 hover:bg-gray-100 rounded-lg">
              <Filter size={18} className="text-gray-500" />
            </button>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="flex gap-2 mb-4">
          {(['all', 'earned', 'spent'] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                filter === f
                  ? 'bg-emerald-500 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>

        {/* Transaction List */}
        <div className="space-y-3">
          {transactions.map((tx, index) => (
            <div key={tx.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                  index % 3 === 2 ? 'bg-red-100' : 'bg-emerald-100'
                }`}>
                  {index % 3 === 2 ? (
                    <Gift className="text-red-600" size={20} />
                  ) : (
                    <Recycle className="text-emerald-600" size={20} />
                  )}
                </div>
                <div>
                  <p className="font-medium text-gray-800">
                    {index % 3 === 2 ? 'Reward Redeemed' : `${tx.wasteType} Recycled`}
                  </p>
                  <p className="text-xs text-gray-500">
                    {tx.timestamp.toLocaleDateString()} • {tx.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>
              </div>
              <div className={`flex items-center gap-1 font-semibold ${
                index % 3 === 2 ? 'text-red-600' : 'text-emerald-600'
              }`}>
                {index % 3 === 2 ? (
                  <>
                    <ArrowDownRight size={16} />
                    -{tx.credits * 2}
                  </>
                ) : (
                  <>
                    <ArrowUpRight size={16} />
                    +{tx.credits}
                  </>
                )}
                <span className="text-lg">🌿</span>
              </div>
            </div>
          ))}
        </div>

        {/* Load More */}
        <button className="w-full mt-4 py-3 text-emerald-600 font-medium hover:bg-emerald-50 rounded-xl transition-colors">
          Load More Transactions
        </button>
      </div>
    </div>
  );
}
