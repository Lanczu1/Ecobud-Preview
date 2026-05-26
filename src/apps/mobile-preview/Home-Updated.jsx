import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { 
  Bell, 
  Coins, 
  Flame, 
  BookOpen, 
  Trophy, 
  ArrowLeftRight, 
  Calendar,
  ChevronRight,
  Leaf
} from 'lucide-react';
import ResponsiveLayout from '../../components/ResponsiveLayout';
import BottomNav from '../../components/BottomNav';
import EcoCard from '../../components/EcoCard';
import { useAppStore } from '../../stores/useAppStore';

const HomeUpdated = () => {
  const navigate = useNavigate();
  const { currentUser, challenges } = useAppStore();

  const todayChallenge = challenges.find(c => c.status === 'active')[0];

  const quickAccessItems = [
    { id: 'learn', icon: BookOpen, label: 'Learn', color: 'bg-blue-500', path: '/learn' },
    { id: 'challenges', icon: Trophy, label: 'Challenges', color: 'bg-purple-500', path: '/challenges' },
    { id: 'swap', icon: ArrowLeftRight, label: 'Swap', color: 'bg-orange-500', path: '/swap' },
    { id: 'events', icon: Calendar, label: 'Events', color: 'bg-pink-500', path: '/events' }
  ];

  return (
    <ResponsiveLayout title="Home Dashboard" showHeader={false}>
      <div className="flex flex-col min-h-screen bg-white">
        {/* Top Bar */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="flex items-center justify-between px-6 py-4 bg-white border-b border-gray-100"
        >
          <div className="flex items-center gap-3">
            <img 
              src={currentUser.avatar} 
              alt="Avatar"
              className="w-10 h-10 rounded-full"
            />
            <div>
              <h1 className="font-bold text-gray-800">ECOBUD</h1>
              <p className="text-xs text-gray-500">Welcome back!</p>
            </div>
          </div>
        </motion.div>

        {/* Main Content Area */}
        <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3 pb-20">
          {/* Eco-Coin Balance Card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: 0.1 }}
          >
            <EcoCard className="eco-gradient text-white p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-white/90 text-sm mb-2">Eco-Coins Balance</p>
                  <div className="flex items-center gap-2">
                    <Coins size={28} />
                    <span className="text-4xl font-bold">{currentUser.ecoCoins}</span>
                  </div>
                </div>
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  className="w-14 h-14 bg-white/20 rounded-full flex items-center justify-center"
                >
                  <Leaf size={28} className="text-white" />
                </motion.div>
              </div>
            </EcoCard>
          </motion.div>

          {/* Daily Streak Card */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: 0.2 }}
          >
            <EcoCard className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-14 h-14 bg-orange-100 rounded-lg flex items-center justify-center">
                    <Flame size={28} className="text-orange-500" />
                  </div>
                  <div>
                    <p className="font-bold text-gray-800 text-lg">Daily Streak</p>
                    <p className="text-sm text-gray-600">Keep it going!</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-3xl font-bold text-orange-500">{currentUser.dailyStreak}</p>
                  <p className="text-sm text-gray-500">days</p>
                </div>
              </div>
            </EcoCard>
          </motion.div>

          {/* Today's Challenge */}
          {todayChallenge && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.3 }}
            >
              <EcoCard className="p-4">
                <div className="flex items-start gap-3">
                  <img 
                    src={todayChallenge.image} 
                    alt={todayChallenge.title}
                    className="w-20 h-20 rounded-lg object-cover"
                  />
                  <div className="flex-1">
                    <h3 className="font-bold text-gray-800 text-lg mb-2">Today's Challenge</h3>
                    <p className="text-gray-600 mb-3">{todayChallenge.description}</p>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-eco-green-600">
                        <Coins size={20} />
                        <span className="font-bold text-lg">{todayChallenge.reward} coins</span>
                      </div>
                    </div>
                  </div>
                </div>
              </EcoCard>
            </motion.div>
          )}

          {/* Recent Activity */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.4 }}
          >
            <h3 className="font-bold text-gray-800 text-lg mb-3">Recent Activity</h3>
            <EcoCard className="p-4">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-eco-green-100 rounded-full flex items-center justify-center">
                    <Trophy size={20} className="text-eco-green-600" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-gray-800">Completed "Meatless Monday"</p>
                    <p className="text-sm text-gray-500">2 hours ago</p>
                  </div>
                  <span className="font-bold text-eco-green-600 text-lg">+200</span>
                </div>
                
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                    <BookOpen size={20} className="text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-gray-800">Started "Recycling Basics"</p>
                    <p className="text-sm text-gray-500">Yesterday</p>
                  </div>
                  <span className="font-bold text-eco-green-600 text-lg">+50</span>
                </div>
              </div>
            </EcoCard>
          </motion.div>
        </div>

        {/* Bottom Content Area with Action Buttons */}
        <motion.div
          initial={{ y: 100 }}
          animate={{ y: 0 }}
          transition={{ type: 'spring', stiffness: 300, damping: 30, delay: 0.5 }}
          className="px-6 py-4 bg-white border-t border-gray-100"
        >
          {/* Quick Access Buttons - Moved to Bottom */}
          <h3 className="font-semibold text-gray-800 mb-3">Quick Access</h3>
          <div className="grid grid-cols-2 gap-3 mobile-grid-2 mb-4">
            {quickAccessItems.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.button
                  key={item.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.2, delay: 0.6 + index * 0.1 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => navigate(item.path)}
                  className="bg-white rounded-xl p-4 border border-gray-200 hover:shadow-md transition-shadow touch-target"
                >
                  <div className={`w-12 h-12 ${item.color} rounded-lg flex items-center justify-center mx-auto mb-3`}>
                    <Icon size={24} className="text-white" />
                  </div>
                  <p className="font-medium text-gray-800 mobile-text">{item.label}</p>
                </motion.button>
              );
            })}
          </div>

          {/* Action Buttons - Bottom Content Area */}
          <div className="space-y-3">
            {todayChallenge && (
              <motion.button
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.2, delay: 0.7 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate('/challenges')}
                className="w-full btn-small-mobile btn-primary-mobile flex items-center justify-center gap-2"
              >
                <Trophy size={16} />
                View Today's Challenge
              </motion.button>
            )}
            
            <motion.button
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.2, delay: 0.8 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate('/rewards')}
              className="w-full btn-small-mobile btn-secondary-mobile flex items-center justify-center gap-2"
            >
              <Coins size={16} />
              Browse Rewards
            </motion.button>
          </div>
        </motion.div>

        <BottomNav activeTab="home" />
      </div>
    </ResponsiveLayout>
  );
};

export default HomeUpdated;
