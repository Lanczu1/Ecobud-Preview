import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Trophy, Calendar, Filter, Users, Clock, Coins } from 'lucide-react';
import ResponsiveLayout from '../../components/ResponsiveLayout';
import BottomNav from '../../components/BottomNav';
import ChallengeCard from '../../components/ChallengeCard';
import { useAppStore } from '../../stores/useAppStore';

const Challenges = () => {
  const navigate = useNavigate();
  const { challenges, currentUser, joinChallenge } = useAppStore();
  const [activeTab, setActiveTab] = useState('active');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = ['all', 'Waste Reduction', 'Transportation', 'Food', 'Energy', 'Lifestyle'];

  const tabs = [
    { id: 'active', label: 'Active', count: challenges.filter(c => c.status === 'active').length },
    { id: 'completed', label: 'Completed', count: challenges.filter(c => c.status === 'completed').length },
    { id: 'daily', label: 'Daily', count: 1 }
  ];

  const filteredChallenges = challenges.filter(challenge => {
    const matchesTab = activeTab === 'daily' 
      ? challenge.id === 1 
      : challenge.status === activeTab;
    const matchesCategory = selectedCategory === 'all' || challenge.category === selectedCategory;
    return matchesTab && matchesCategory;
  });

  const isJoined = (challengeId) => {
    return currentUser?.joinedChallenges?.includes(challengeId) || false;
  };

  const handleJoinChallenge = (challengeId) => {
    joinChallenge(challengeId);
  };

  return (
    <ResponsiveLayout title="Eco-Challenges" showHeader={false}>
      <div className="flex flex-col h-full pb-20">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="px-6 py-4 bg-white border-b border-gray-100"
        >
          <h1 className="text-2xl font-bold text-gray-800 mb-4">Eco-Challenges</h1>
          
          {/* Tabs */}
          <div className="flex gap-2 mb-4">
            {tabs.map((tab) => (
              <motion.button
                key={tab.id}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium transition-colors ${
                  activeTab === tab.id
                    ? 'bg-eco-green-600 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {tab.label}
                {tab.count > 0 && (
                  <span className="ml-1 px-1.5 py-0.5 bg-white/20 rounded-full text-xs">
                    {tab.count}
                  </span>
                )}
              </motion.button>
            ))}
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
                <Filter size={12} />
                {category}
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Challenges List */}
        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
          {filteredChallenges.map((challenge, index) => (
            <motion.div
              key={challenge.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
            >
              <ChallengeCard
                challenge={challenge}
                onJoin={handleJoinChallenge}
                joined={isJoined(challenge.id)}
              />
            </motion.div>
          ))}

          {filteredChallenges.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-8"
            >
              <Trophy size={48} className="text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500">No challenges found</p>
              <p className="text-sm text-gray-400 mt-2">Check back later for new challenges!</p>
            </motion.div>
          )}
        </div>

        {/* Challenge Stats Bar */}
        <motion.div
          initial={{ y: 100 }}
          animate={{ y: 0 }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          className="px-6 py-3 bg-white border-t border-gray-100"
        >
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1 text-eco-green-600">
                <Trophy size={16} />
                <span className="font-medium">{currentUser?.completedChallenges?.length || 0} Completed</span>
              </div>
              <div className="flex items-center gap-1 text-blue-600">
                <Clock size={16} />
                <span className="font-medium">{currentUser?.joinedChallenges?.length || 0} Active</span>
              </div>
            </div>
            <div className="flex items-center gap-1 text-eco-green-600">
              <Coins size={16} />
              <span className="font-medium">{currentUser?.ecoCoins || 0} coins</span>
            </div>
          </div>
        </motion.div>

        <BottomNav activeTab="challenges" />
      </div>
    </ResponsiveLayout>
  );
};

export default Challenges;
