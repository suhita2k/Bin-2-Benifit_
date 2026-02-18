import { useAuthStore } from '../../store/authStore';
import { StatCard } from '../../components/StatCard';
import { mockTransactions, weeklyData, wasteTypeData } from '../../data/mockData';
import { Wallet, Recycle, Leaf, Award, TrendingUp, ArrowRight } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, PieChart, Pie, Cell, Tooltip } from 'recharts';

export function UserDashboard() {
  const { user } = useAuthStore();
  
  if (!user) return null;

  const userTransactions = mockTransactions.filter(t => t.userId === user.id).slice(0, 5);

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-emerald-500 to-green-600 rounded-2xl p-6 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2"></div>
        <div className="relative z-10">
          <h1 className="text-2xl md:text-3xl font-bold mb-2">Welcome back, {user.name}! 👋</h1>
          <p className="text-emerald-100">Keep recycling to earn more green credits and help save the planet.</p>
          <div className="mt-4 flex flex-wrap gap-4">
            <div className="bg-white/20 backdrop-blur-sm rounded-xl px-4 py-2">
              <p className="text-xs text-emerald-100">Impact Score</p>
              <p className="text-xl font-bold">{user.impactScore}/100</p>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-xl px-4 py-2">
              <p className="text-xs text-emerald-100">Carbon Saved</p>
              <p className="text-xl font-bold">{user.carbonSaved} kg</p>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-xl px-4 py-2">
              <p className="text-xs text-emerald-100">Items Recycled</p>
              <p className="text-xl font-bold">{user.totalRecycled}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Credits"
          value={`${user.credits.toLocaleString()} 🌿`}
          icon={Wallet}
          color="emerald"
          trend={12}
        />
        <StatCard
          title="Items Recycled"
          value={user.totalRecycled}
          icon={Recycle}
          color="blue"
          trend={8}
        />
        <StatCard
          title="Carbon Saved"
          value={`${user.carbonSaved} kg`}
          icon={Leaf}
          color="purple"
          trend={15}
        />
        <StatCard
          title="Badges Earned"
          value={user.badges.length}
          icon={Award}
          color="orange"
        />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Weekly Activity */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-gray-800">Weekly Activity</h3>
            <span className="text-xs text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full">+23% this week</span>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklyData}>
                <XAxis dataKey="day" axisLine={false} tickLine={false} fontSize={12} />
                <YAxis axisLine={false} tickLine={false} fontSize={12} />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                />
                <Bar dataKey="credits" fill="#10B981" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Waste Breakdown */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <h3 className="font-bold text-gray-800 mb-4">Waste Breakdown</h3>
          <div className="flex items-center gap-6">
            <div className="h-48 w-48">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={wasteTypeData}
                    cx="50%"
                    cy="50%"
                    innerRadius={40}
                    outerRadius={70}
                    dataKey="value"
                  >
                    {wasteTypeData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex-1 space-y-2">
              {wasteTypeData.map((item) => (
                <div key={item.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                    <span className="text-sm text-gray-600">{item.name}</span>
                  </div>
                  <span className="text-sm font-semibold text-gray-800">{item.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Recent Activity & Badges */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Transactions */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-gray-800">Recent Activity</h3>
            <button className="text-sm text-emerald-600 hover:text-emerald-700 flex items-center gap-1">
              View All <ArrowRight size={14} />
            </button>
          </div>
          <div className="space-y-3">
            {userTransactions.length > 0 ? userTransactions.map((tx) => (
              <div key={tx.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-emerald-100 rounded-xl flex items-center justify-center">
                    <Recycle className="text-emerald-600" size={20} />
                  </div>
                  <div>
                    <p className="font-medium text-gray-800">{tx.wasteType}</p>
                    <p className="text-xs text-gray-500">{tx.weight}kg • {tx.timestamp.toLocaleDateString()}</p>
                  </div>
                </div>
                <span className="text-emerald-600 font-semibold">+{tx.credits} 🌿</span>
              </div>
            )) : (
              <div className="text-center py-8 text-gray-500">
                <Recycle className="mx-auto mb-2 text-gray-300" size={40} />
                <p>No transactions yet</p>
                <p className="text-sm">Start recycling to earn credits!</p>
              </div>
            )}
          </div>
        </div>

        {/* Badges */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-gray-800">Your Badges</h3>
            <span className="text-xs text-gray-500">{user.badges.length} earned</span>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {user.badges.map((badge, index) => (
              <div key={index} className="p-4 bg-gradient-to-br from-emerald-50 to-green-50 rounded-xl border border-emerald-100">
                <div className="text-3xl mb-2">
                  {index === 0 ? '🌱' : index === 1 ? '⚔️' : index === 2 ? '🎯' : '🏆'}
                </div>
                <p className="font-semibold text-gray-800 text-sm">{badge}</p>
              </div>
            ))}
            <div className="p-4 bg-gray-50 rounded-xl border border-dashed border-gray-200 flex items-center justify-center">
              <div className="text-center">
                <TrendingUp className="mx-auto text-gray-300" size={24} />
                <p className="text-xs text-gray-400 mt-1">Keep recycling!</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
