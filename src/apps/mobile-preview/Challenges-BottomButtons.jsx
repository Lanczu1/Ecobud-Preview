import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Trophy, Calendar, Filter, Users, Clock, Coins } from 'lucide-react';
import ResponsiveLayout from '../../components/ResponsiveLayout';
import BottomNav from '../../components/BottomNav';
import ChallengeCard from '../../components/ChallengeCard';
import { useAppStore } from '../../stores/useAppStore';

const ChallengesBottomButtons = () => {
  const navigate = useNavigate();
  const { challenges, currentUser, joinChallenge } = useAppStore();
  const [activeTab, setActiveTab] = useState('active');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = ['Energy', 'Water', 'Waste', 'Transport', 'Community'];

  const filteredChallenges = challenges.filter(challenge => {
    const matchesTab = activeTab === 'daily' 
      ? challenge.isDaily 
      : activeTab === 'completed' 
      ? currentUser?.completedChallenges?.includes(challenge.id)
      : challenge.status === 'active' && !currentUser?.completedChallenges?.includes(challenge.id);
    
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
          
          {/* Challenge Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.1 }}
            className="grid grid-cols-3 gap-3 mb-4"
          >
            <div className="bg-eco-green-50 rounded-lg p-4 text-center">
              <Trophy size={24} className="text-eco-green-600 mx-auto mb-2" />
              <p className="text-sm text-gray-600 font-medium">Completed</p>
              <p className="text-xl font-bold text-eco-green-600">{currentUser?.completedChallenges?.length || 0}</p>
            </div>
            <div className="bg-blue-50 rounded-lg p-4 text-center">
              <Clock size={24} className="text-blue-600 mx-auto mb-2" />
              <p className="text-sm text-gray-600 font-medium">Active</p>
              <p className="text-xl font-bold text-blue-600">{currentUser?.joinedChallenges?.length || 0}</p>
            </div>
            <div className="bg-orange-50 rounded-lg p-4 text-center">
              <Coins size={24} className="text-orange-600 mx-auto mb-2" />
              <p className="text-sm text-gray-600 font-medium">Coins</p>
              <p className="text-xl font-bold text-orange-600">{currentUser?.ecoCoins || 0}</p>
            </div>
          </motion.div>
        </motion.div>

        {/* Challenges List - Main Content Area */}
        <div className="flex-1 overflow-y-auto px-4 py-4 pb-20">
          {filteredChallenges.length > 0 ? (
            <div className="space-y-4">
              {filteredChallenges.map((challenge, index) => (
                <motion.div
                  key={challenge.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                >
                  <ChallengeCard
                    challenge={challenge}
                    joined={isJoined(challenge.id)}
                    onJoin={handleJoinChallenge}
                  />
                </motion.div>
              ))}
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-12"
            >
              <Trophy size={64} className="text-gray-300 mx-auto mb-6" />
              <p className="text-xl font-semibold text-gray-600 mb-2">No challenges found</p>
              <p className="text-gray-500">Check back later for new challenges!</p>
            </motion.div>
          )}
        </div>

        {/* Bottom Content Area with Action Buttons */}
        <motion.div
          initial={{ y: 100 }}
          animate={{ y: 0 }}
          transition={{ type: 'spring', stiffness: 300, damping: 30, delay: 0.5 }}
          className="px-4 py-4 bg-white border-t border-gray-100"
        >
          {/* Category Tabs - Moved to Bottom */}
          <div className="flex gap-2 mb-4">
            {['active', 'completed', 'daily'].map((tab) => (
              <motion.button
                key={tab}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveTab(tab)}
                className={`btn-small-mobile font-medium transition-colors ${
                  activeTab === tab
                    ? 'bg-eco-green-600 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </motion.button>
            ))}
          </div>

          {/* Category Filter - Moved to Bottom */}
          <div className="flex gap-2 overflow-x-auto scrollbar-hide mb-4">
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelectedCategory('all')}
              className={`btn-small-mobile rounded-full text-xs font-medium whitespace-nowrap transition-colors ${
                selectedCategory === 'all'
                  ? 'bg-eco-green-600 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              All Categories
            </motion.button>
            {categories.map((category) => (
              <motion.button
                key={category}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedCategory(category)}
                className={`btn-small-mobile rounded-full text-xs font-medium whitespace-nowrap transition-colors ${
                  selectedCategory === category
                    ? 'bg-eco-green-600 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {category}
              </motion.button>
            ))}
          </div>

          {/* Action Buttons - Bottom Content Area */}
          <div className="space-y-3">
            <motion.button
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.2, delay: 0.6 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate('/learn')}
              className="w-full btn-small-mobile btn-secondary-mobile flex items-center justify-center gap-2"
            >
              <Trophy size={16} />
              Create New Challenge
            </motion.button>
            
            <motion.button
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.2, delay: 0.7 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate('/leaderboard')}
              className="w-full btn-small-mobile btn-primary-mobile flex items-center justify-center gap-2"
            >
              <Trophy size={16} />
              View Leaderboard
            </motion.button>
          </div>
        </motion.div>

        <BottomNav activeTab="challenges" />
      </div>
    </ResponsiveLayout>
  );
};

export default ChallengesBottomButtons;
