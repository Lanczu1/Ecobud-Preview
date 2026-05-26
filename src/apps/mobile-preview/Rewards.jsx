import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Search, Filter, Coins, Gift, Info, Store } from 'lucide-react';
import ResponsiveLayout from '../../components/ResponsiveLayout';
import BottomNav from '../../components/BottomNav';
import RewardCard from '../../components/RewardCard';
import { useAppStore } from '../../stores/useAppStore';

const Rewards = () => {
  const navigate = useNavigate();
  const { rewards, currentUser, redeemReward } = useAppStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = ['all', 'Food & Beverage', 'Merchandise', 'Transportation', 'Environmental'];

  const filteredRewards = rewards.filter(reward => {
    const matchesSearch = reward.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         reward.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || reward.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleRedeemReward = (rewardId) => {
    redeemReward(rewardId);
  };

  const availableRewards = filteredRewards.filter(r => r.available);
  const unavailableRewards = filteredRewards.filter(r => !r.available);

  return (
    <ResponsiveLayout title="Rewards & Eco-Coins" showHeader={false}>
      <div className="flex flex-col h-full pb-20">
        {/* Header with Balance */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="px-6 py-4 bg-white border-b border-gray-100"
        >
          <h1 className="text-2xl font-bold text-gray-800 mb-4">Rewards</h1>
          
          {/* Eco-Coin Balance */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3, delay: 0.1 }}
            className="eco-gradient rounded-xl p-4 text-white mb-4"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/80 text-sm">Your Eco-Coins</p>
                <div className="flex items-center gap-2 mt-1">
                  <Coins size={24} />
                  <span className="text-3xl font-bold">{currentUser?.ecoCoins || 0}</span>
                </div>
              </div>
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center"
              >
                <Gift size={24} className="text-white" />
              </motion.div>
            </div>
          </motion.div>

          {/* Search Bar */}
          <div className="relative mb-4">
            <Search size={20} className="absolute left-3 top-3 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search rewards..."
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-eco-green-500 focus:border-eco-green-500 outline-none"
            />
          </div>

          {/* Category Filters */}
          <div className="flex gap-2 overflow-x-auto scrollbar-hide">
            {categories.map((category) => (
              <motion.button
                key={category}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedCategory(category)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-colors flex items-center gap-1 ${
                  selectedCategory === category
                    ? 'bg-eco-green-600 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                <Store size={12} />
                {category}
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Rewards List */}
        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-6">
          {/* Available Rewards */}
          {availableRewards.length > 0 && (
            <div>
              <h3 className="font-semibold text-gray-800 mb-3">Available Rewards</h3>
              <div className="grid grid-cols-2 gap-4">
                {availableRewards.map((reward, index) => (
                  <motion.div
                    key={reward.id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                  >
                    <RewardCard
                      reward={reward}
                      onRedeem={handleRedeemReward}
                      userCoins={currentUser?.ecoCoins || 0}
                    />
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          {/* Unavailable Rewards */}
          {unavailableRewards.length > 0 && (
            <div>
              <h3 className="font-semibold text-gray-800 mb-3">Currently Unavailable</h3>
              <div className="grid grid-cols-2 gap-4">
                {unavailableRewards.map((reward, index) => (
                  <motion.div
                    key={reward.id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                  >
                    <RewardCard
                      reward={reward}
                      onRedeem={handleRedeemReward}
                      userCoins={currentUser?.ecoCoins || 0}
                    />
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          {filteredRewards.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-8"
            >
              <Gift size={48} className="text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500">No rewards found</p>
              <p className="text-sm text-gray-400 mt-2">Try adjusting your search or filters</p>
            </motion.div>
          )}
        </div>

        {/* How to Earn Section */}
        <motion.div
          initial={{ y: 100 }}
          animate={{ y: 0 }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          className="px-6 py-4 bg-white border-t border-gray-100"
        >
          <motion.button
            whileTap={{ scale: 0.98 }}
            onClick={() => alert('How to earn Eco-Coins:\n\n• Complete daily challenges\n• Participate in events\n• Finish learning modules\n• Refer friends\n• Maintain daily streaks')}
            className="w-full flex items-center justify-center gap-2 py-2 text-eco-green-600 font-medium"
          >
            <Info size={16} />
            How to Earn Eco-Coins
          </motion.button>
        </motion.div>

        <BottomNav activeTab="profile" />
      </div>
    </ResponsiveLayout>
  );
};

export default Rewards;
