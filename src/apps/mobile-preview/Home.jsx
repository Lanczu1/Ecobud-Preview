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

const Home = () => {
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
          <motion.button
            whileTap={{ scale: 0.9 }}
            className="relative p-2 bg-gray-100 rounded-lg"
          >
            <Bell size={20} className="text-gray-600" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
          </motion.button>
        </motion.div>

        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4 pb-20">
          {/* Eco-Coin Balance Card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: 0.1 }}
          >
            <EcoCard className="eco-gradient text-white">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-white/80 text-sm mb-1">Eco-Coins Balance</p>
                  <div className="flex items-center gap-2">
                    <Coins size={24} />
                    <span className="text-3xl font-bold">{currentUser.ecoCoins}</span>
                  </div>
                </div>
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center"
                >
                  <Leaf size={24} className="text-white" />
                </motion.div>
              </div>
            </EcoCard>
          </motion.div>

          {/* Daily Streak Card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: 0.2 }}
          >
            <EcoCard>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                    <Flame size={24} className="text-orange-500" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800">Daily Streak</p>
                    <p className="text-sm text-gray-600">{currentUser.streak} days in a row!</p>
                  </div>
                </div>
                <ChevronRight size={20} className="text-gray-400" />
              </div>
            </EcoCard>
          </motion.div>

          {/* Today's Eco Challenge */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: 0.3 }}
          >
            <EcoCard>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-gray-800">Today's Eco Challenge</h3>
                  <span className="px-2 py-1 bg-eco-green-100 text-eco-green-700 rounded-full text-xs font-medium">
                    Active
                  </span>
                </div>
                
                {todayChallenge && (
                  <div>
                    <h4 className="font-medium text-gray-700 mb-2">{todayChallenge.title}</h4>
                    <p className="text-sm text-gray-600 mb-3">{todayChallenge.description}</p>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1 text-eco-green-600">
                        <Coins size={16} />
                        <span className="font-medium">{todayChallenge.reward} coins</span>
                      </div>
                      <motion.button
                        whileTap={{ scale: 0.95 }}
                        onClick={() => navigate('/challenges')}
                        className="btn-small-mobile btn-primary-mobile"
                      >
                        View Challenge
                      </motion.button>
                    </div>
                  </div>
                )}
              </div>
            </EcoCard>
          </motion.div>

          {/* Quick Access Grid */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.4 }}
          >
            <h3 className="font-semibold text-gray-800 mb-3">Quick Access</h3>
            <div className="grid grid-cols-2 gap-3 mobile-grid-2">
              {quickAccessItems.map((item, index) => {
                const Icon = item.icon;
                return (
                  <motion.button
                    key={item.id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.2, delay: 0.5 + index * 0.1 }}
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
          </motion.div>

          {/* Recent Activity */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.6 }}
          >
            <h3 className="font-semibold text-gray-800 mb-3">Recent Activity</h3>
            <EcoCard>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-eco-green-100 rounded-full flex items-center justify-center">
                    <Trophy size={16} className="text-eco-green-600" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-800">Completed "Meatless Monday"</p>
                    <p className="text-xs text-gray-500">2 hours ago</p>
                  </div>
                  <span className="text-sm font-medium text-eco-green-600">+200</span>
                </div>
                
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                    <BookOpen size={16} className="text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-800">Started "Recycling Basics"</p>
                    <p className="text-xs text-gray-500">Yesterday</p>
                  </div>
                  <span className="text-sm font-medium text-eco-green-600">+50</span>
                </div>
              </div>
            </EcoCard>
          </motion.div>
        </div>

        <BottomNav activeTab="home" />
      </div>
    </ResponsiveLayout>
  );
};

export default Home;
