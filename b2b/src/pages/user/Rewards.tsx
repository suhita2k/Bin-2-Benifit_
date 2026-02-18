import { useState } from 'react';
import { useAuthStore } from '../../store/authStore';
import { mockRewards } from '../../data/mockData';
import { Search, Check, X } from 'lucide-react';

export function Rewards() {
  const { user, updateCredits } = useAuthStore();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [showModal, setShowModal] = useState(false);
  const [selectedReward, setSelectedReward] = useState<typeof mockRewards[0] | null>(null);
  const [redeemed, setRedeemed] = useState(false);

  if (!user) return null;

  const categories = ['all', ...new Set(mockRewards.map(r => r.category))];
  
  const filteredRewards = mockRewards.filter(r => {
    const matchSearch = r.name.toLowerCase().includes(search.toLowerCase());
    const matchCategory = category === 'all' || r.category === category;
    return matchSearch && matchCategory;
  });

  const handleRedeem = (reward: typeof mockRewards[0]) => {
    setSelectedReward(reward);
    setShowModal(true);
    setRedeemed(false);
  };

  const confirmRedeem = () => {
    if (selectedReward && user.credits >= selectedReward.creditCost) {
      updateCredits(-selectedReward.creditCost);
      setRedeemed(true);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Rewards Store</h1>
          <p className="text-gray-500">Redeem your green credits for exciting rewards</p>
        </div>
        <div className="flex items-center gap-3 px-4 py-2 bg-emerald-50 rounded-xl">
          <span className="text-emerald-600">Your Balance:</span>
          <span className="text-xl font-bold text-emerald-700">{user.credits} 🌿</span>
        </div>
      </div>

      {/* Search & Filter */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Search rewards..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none"
          />
        </div>
        <div className="flex gap-2 overflow-x-auto pb-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all ${
                category === cat
                  ? 'bg-emerald-500 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {cat.charAt(0).toUpperCase() + cat.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Rewards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filteredRewards.map((reward) => {
          const canAfford = user.credits >= reward.creditCost;
          return (
            <div
              key={reward.id}
              className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow"
            >
              <div className="h-32 bg-gradient-to-br from-emerald-50 to-green-50 flex items-center justify-center">
                <span className="text-6xl">{reward.image}</span>
              </div>
              <div className="p-4">
                <span className="text-xs text-emerald-600 font-medium bg-emerald-50 px-2 py-1 rounded-full">
                  {reward.category}
                </span>
                <h3 className="font-bold text-gray-800 mt-2">{reward.name}</h3>
                <p className="text-sm text-gray-500 mt-1">{reward.description}</p>
                <p className="text-xs text-gray-400 mt-2">by {reward.partner}</p>
                
                <div className="flex items-center justify-between mt-4 pt-4 border-t">
                  <div>
                    <span className="text-lg font-bold text-emerald-600">{reward.creditCost}</span>
                    <span className="text-emerald-600"> 🌿</span>
                  </div>
                  <button
                    onClick={() => handleRedeem(reward)}
                    disabled={!canAfford || reward.stock === 0}
                    className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                      canAfford && reward.stock > 0
                        ? 'bg-emerald-500 text-white hover:bg-emerald-600'
                        : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                    }`}
                  >
                    {reward.stock === 0 ? 'Out of Stock' : canAfford ? 'Redeem' : 'Not Enough'}
                  </button>
                </div>
                {reward.stock < 10 && reward.stock > 0 && (
                  <p className="text-xs text-orange-500 mt-2">Only {reward.stock} left!</p>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Redemption Modal */}
      {showModal && selectedReward && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 relative">
            <button
              onClick={() => setShowModal(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
            >
              <X size={24} />
            </button>

            {!redeemed ? (
              <>
                <div className="text-center">
                  <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-4xl">{selectedReward.image}</span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-800">{selectedReward.name}</h3>
                  <p className="text-gray-500 mt-2">{selectedReward.description}</p>
                </div>

                <div className="mt-6 p-4 bg-gray-50 rounded-xl space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-500">Cost</span>
                    <span className="font-semibold">{selectedReward.creditCost} 🌿</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Your Balance</span>
                    <span className="font-semibold">{user.credits} 🌿</span>
                  </div>
                  <div className="pt-2 border-t flex justify-between">
                    <span className="text-gray-700">After Redemption</span>
                    <span className="font-bold text-emerald-600">
                      {user.credits - selectedReward.creditCost} 🌿
                    </span>
                  </div>
                </div>

                <div className="flex gap-3 mt-6">
                  <button
                    onClick={() => setShowModal(false)}
                    className="flex-1 py-3 border-2 border-gray-200 text-gray-600 font-semibold rounded-xl hover:bg-gray-50"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={confirmRedeem}
                    className="flex-1 py-3 bg-emerald-500 text-white font-semibold rounded-xl hover:bg-emerald-600"
                  >
                    Confirm Redeem
                  </button>
                </div>
              </>
            ) : (
              <div className="text-center py-4">
                <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Check className="text-emerald-500" size={40} />
                </div>
                <h3 className="text-xl font-bold text-gray-800">Reward Redeemed! 🎉</h3>
                <p className="text-gray-500 mt-2">
                  Your {selectedReward.name} has been added to your account
                </p>
                <div className="mt-4 p-4 bg-emerald-50 rounded-xl">
                  <p className="text-sm text-emerald-700">
                    Check your email for the redemption code and instructions.
                  </p>
                </div>
                <button
                  onClick={() => setShowModal(false)}
                  className="mt-6 w-full py-3 bg-emerald-500 text-white font-semibold rounded-xl hover:bg-emerald-600"
                >
                  Done
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
