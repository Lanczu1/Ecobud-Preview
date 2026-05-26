import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Trophy, Medal, Crown, Star, TrendingUp } from 'lucide-react';
import ResponsiveLayout from '../../components/ResponsiveLayout';
import BottomNav from '../../components/BottomNav';
import EcoCard from '../../components/EcoCard';
import { useAppStore } from '../../stores/useAppStore';

const Leaderboard = () => {
  const navigate = useNavigate();
  const { leaderboard, currentUser } = useAppStore();
  const [timeFilter, setTimeFilter] = useState('weekly');

  const timeFilters = [
    { id: 'weekly', label: 'Weekly' },
    { id: 'allTime', label: 'All-Time' }
  ];

  const getRankIcon = (rank) => {
    switch (rank) {
      case 1:
        return <Crown size={24} className="text-yellow-500" />;
      case 2:
        return <Medal size={24} className="text-gray-400" />;
      case 3:
        return <Medal size={24} className="text-orange-600" />;
      default:
        return <span className="text-lg font-bold text-gray-600">#{rank}</span>;
    }
  };

  const getRankBadge = (rank) => {
    switch (rank) {
      case 1:
        return 'bg-gradient-to-r from-yellow-400 to-yellow-600 text-white';
      case 2:
        return 'bg-gradient-to-r from-gray-300 to-gray-500 text-white';
      case 3:
        return 'bg-gradient-to-r from-orange-400 to-orange-600 text-white';
      default:
        return 'bg-gray-100 text-gray-600';
    }
  };

  const getLevelColor = (level) => {
    if (level.includes('Earth Guardian')) return 'text-purple-600';
    if (level.includes('Green Champion')) return 'text-blue-600';
    if (level.includes('Eco Warrior')) return 'text-green-600';
    return 'text-gray-600';
  };

  const isCurrentUser = (userId) => {
    return currentUser?.id === userId;
  };

  return (
    <ResponsiveLayout title="Leaderboard" showHeader={false}>
      <div className="flex flex-col h-full pb-20">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="px-6 py-4 bg-white border-b border-gray-100"
        >
          <h1 className="text-2xl font-bold text-gray-800 mb-4">Leaderboard</h1>
          
          {/* Time Filter */}
          <div className="flex gap-2">
            {timeFilters.map((filter) => (
              <motion.button
                key={filter.id}
                whileTap={{ scale: 0.95 }}
                onClick={() => setTimeFilter(filter.id)}
                className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-colors ${
                  timeFilter === filter.id
                    ? 'bg-eco-green-600 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {filter.label}
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Top 3 Podium */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.1 }}
          className="px-6 py-4"
        >
          <div className="flex items-end justify-center gap-4 mb-6">
            {/* 2nd Place */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.2 }}
              className="flex flex-col items-center"
            >
              <div className="relative">
                <img 
                  src={leaderboard[1]?.avatar} 
                  alt={leaderboard[1]?.name}
                  className="w-16 h-16 rounded-full border-3 border-gray-300"
                />
                <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-gray-400 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs font-bold">2</span>
                </div>
              </div>
              <p className="text-sm font-medium text-gray-800 mt-2">{leaderboard[1]?.name}</p>
              <p className="text-xs text-gray-500">{leaderboard[1]?.points} pts</p>
            </motion.div>

            {/* 1st Place */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.1 }}
              className="flex flex-col items-center -mt-4"
            >
              <motion.div
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                className="relative"
              >
                <img 
                  src={leaderboard[0]?.avatar} 
                  alt={leaderboard[0]?.name}
                  className="w-20 h-20 rounded-full border-3 border-yellow-400"
                />
                <div className="absolute -top-2 -right-2">
                  <Crown size={24} className="text-yellow-500" />
                </div>
              </motion.div>
              <p className="text-sm font-bold text-gray-800 mt-2">{leaderboard[0]?.name}</p>
              <p className="text-xs text-gray-500">{leaderboard[0]?.points} pts</p>
            </motion.div>

            {/* 3rd Place */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.3 }}
              className="flex flex-col items-center"
            >
              <div className="relative">
                <img 
                  src={leaderboard[2]?.avatar} 
                  alt={leaderboard[2]?.name}
                  className="w-16 h-16 rounded-full border-3 border-orange-400"
                />
                <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-orange-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs font-bold">3</span>
                </div>
              </div>
              <p className="text-sm font-medium text-gray-800 mt-2">{leaderboard[2]?.name}</p>
              <p className="text-xs text-gray-500">{leaderboard[2]?.points} pts</p>
            </motion.div>
          </div>
        </motion.div>

        {/* Rankings List */}
        <div className="flex-1 overflow-y-auto px-6 space-y-3">
          {leaderboard.slice(3).map((user, index) => (
            <motion.div
              key={user.rank}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: 0.4 + index * 0.05 }}
            >
              <EcoCard className={`${isCurrentUser(user.id) ? 'ring-2 ring-eco-green-500' : ''}`}>
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 ${getRankBadge(user.rank)} rounded-full flex items-center justify-center flex-shrink-0`}>
                    {getRankIcon(user.rank)}
                  </div>
                  
                  <img 
                    src={user.avatar} 
                    alt={user.name}
                    className="w-12 h-12 rounded-full"
                  />
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="font-medium text-gray-800 truncate">
                        {user.name}
                        {isCurrentUser(user.id) && (
                          <span className="ml-1 px-2 py-0.5 bg-eco-green-100 text-eco-green-700 rounded-full text-xs">
                            You
                          </span>
                        )}
                      </p>
                    </div>
                    <p className={`text-xs font-medium ${getLevelColor(user.level)}`}>
                      {user.level}
                    </p>
                  </div>
                  
                  <div className="text-right">
                    <p className="font-bold text-gray-800">{user.points}</p>
                    <p className="text-xs text-gray-500">points</p>
                  </div>
                </div>
              </EcoCard>
            </motion.div>
          ))}
        </div>

        {/* Current User Card (if not in top list) */}
        {currentUser && !leaderboard.slice(0, 10).some(u => u.id === currentUser.id) && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="px-6 py-4"
          >
            <EcoCard className="ring-2 ring-eco-green-500">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-eco-green-100 rounded-full flex items-center justify-center">
                  <span className="text-eco-green-600 font-bold">#{currentUser.rank}</span>
                </div>
                
                <img 
                  src={currentUser.avatar} 
                  alt={currentUser.name}
                  className="w-12 h-12 rounded-full"
                />
                
                <div className="flex-1">
                  <p className="font-medium text-gray-800">
                    {currentUser.name}
                    <span className="ml-1 px-2 py-0.5 bg-eco-green-100 text-eco-green-700 rounded-full text-xs">
                      You
                    </span>
                  </p>
                  <p className={`text-xs font-medium ${getLevelColor(currentUser.level)}`}>
                    {currentUser.level}
                  </p>
                </div>
                
                <div className="text-right">
                  <p className="font-bold text-gray-800">{currentUser.ecoCoins}</p>
                  <p className="text-xs text-gray-500">points</p>
                </div>
              </div>
            </EcoCard>
          </motion.div>
        )}

        <BottomNav activeTab="community" />
      </div>
    </ResponsiveLayout>
  );
};

export default Leaderboard;
