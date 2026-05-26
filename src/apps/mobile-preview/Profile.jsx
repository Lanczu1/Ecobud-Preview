import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { 
  Settings, 
  LogOut, 
  Wallet, 
  TrendingUp, 
  Shield, 
  ChevronRight,
  Copy,
  Eye,
  EyeOff,
  Bell,
  HelpCircle,
  Leaf,
  Coins,
  Trophy,
  Calendar,
  Flame
} from 'lucide-react';
import ResponsiveLayout from '../../components/ResponsiveLayout';
import BottomNav from '../../components/BottomNav';
import EcoCard from '../../components/EcoCard';
import { useAppStore } from '../../stores/useAppStore';

const Profile = () => {
  const navigate = useNavigate();
  const { currentUser, logout } = useAppStore();
  const [showWalletAddress, setShowWalletAddress] = useState(false);
  const [copiedAddress, setCopiedAddress] = useState(false);

  const walletAddress = '0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb0';

  const handleCopyAddress = () => {
    navigator.clipboard.writeText(walletAddress);
    setCopiedAddress(true);
    setTimeout(() => setCopiedAddress(false), 2000);
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  // Fallback user data if currentUser is not available
  const user = currentUser || {
    name: 'Guest User',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
    level: 1,
    points: 100,
    dailyStreak: 0,
    ecoCoins: 50,
    completedChallenges: [],
    joinedEvents: []
  };

  const profileMenuItems = [
    { 
      id: 'wallet', 
      icon: Wallet, 
      label: 'EcoWallet', 
      description: 'Blockchain wallet coming soon',
      badge: 'Coming Soon',
      color: 'text-purple-600',
      bgColor: 'bg-purple-100'
    },
    { 
      id: 'settings', 
      icon: Settings, 
      label: 'Settings', 
      description: 'Account and app preferences',
      color: 'text-gray-600',
      bgColor: 'bg-gray-100'
    },
    { 
      id: 'notifications', 
      icon: Bell, 
      label: 'Notifications', 
      description: 'Manage your notifications',
      color: 'text-blue-600',
      bgColor: 'bg-blue-100'
    },
    { 
      id: 'help', 
      icon: HelpCircle, 
      label: 'Help & Support', 
      description: 'Get help and contact support',
      color: 'text-green-600',
      bgColor: 'bg-green-100'
    }
  ];

  return (
    <ResponsiveLayout title="Profile" showHeader={false}>
      <div className="flex flex-col min-h-screen bg-white pb-20">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="px-6 py-4 bg-white border-b border-gray-100"
        >
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold text-gray-800">Profile</h1>
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={handleLogout}
              className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
            >
              <LogOut size={20} />
            </motion.button>
          </div>
        </motion.div>

        {/* Main Content */}
        <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
          {/* User Profile Card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: 0.1 }}
          >
            <EcoCard className="p-6">
              <div className="flex items-center gap-4">
                <img 
                  src={user.avatar} 
                  alt={user.name}
                  className="w-20 h-20 rounded-full"
                />
                <div className="flex-1">
                  <h2 className="text-xl font-bold text-gray-800">{user.name}</h2>
                  <p className="text-gray-600 mb-1">Level {user.level} Eco Warrior</p>
                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1 text-eco-green-600">
                      <Leaf size={16} />
                      <span className="text-sm font-medium">{user.points} points</span>
                    </div>
                    <div className="flex items-center gap-1 text-orange-500">
                      <Flame size={16} />
                      <span className="text-sm font-medium">{user.dailyStreak} day streak</span>
                    </div>
                  </div>
                </div>
              </div>
            </EcoCard>
          </motion.div>

          {/* Stats Overview */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: 0.2 }}
          >
            <div className="grid grid-cols-3 gap-3">
              <div className="bg-eco-green-50 rounded-lg p-4 text-center">
                <Coins size={24} className="text-eco-green-600 mx-auto mb-2" />
                <p className="text-2xl font-bold text-eco-green-600">{user.ecoCoins}</p>
                <p className="text-xs text-gray-600">Eco-Coins</p>
              </div>
              <div className="bg-purple-50 rounded-lg p-4 text-center">
                <Trophy size={24} className="text-purple-600 mx-auto mb-2" />
                <p className="text-2xl font-bold text-purple-600">{user.completedChallenges?.length || 0}</p>
                <p className="text-xs text-gray-600">Challenges</p>
              </div>
              <div className="bg-blue-50 rounded-lg p-4 text-center">
                <Calendar size={24} className="text-blue-600 mx-auto mb-2" />
                <p className="text-2xl font-bold text-blue-600">{user.joinedEvents?.length || 0}</p>
                <p className="text-xs text-gray-600">Events</p>
              </div>
            </div>
          </motion.div>

          {/* EcoWallet Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.3 }}
          >
            <EcoCard className="p-4">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                    <Wallet size={24} className="text-purple-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-800">EcoWallet</h3>
                    <p className="text-sm text-gray-600">Blockchain wallet</p>
                  </div>
                </div>
                <span className="px-3 py-1 bg-purple-100 text-purple-600 text-xs font-medium rounded-full">
                  Coming Soon
                </span>
              </div>

              {/* Wallet Address */}
              <div className="bg-gray-50 rounded-lg p-3 mb-3 blur-sm">
                <div className="flex items-center justify-between">
                  <div className="flex-1 mr-2">
                    <p className="text-xs text-gray-500 mb-1">Wallet Address</p>
                    <p className="text-sm font-mono text-gray-800">
                      {showWalletAddress ? walletAddress : `${walletAddress.slice(0, 6)}...${walletAddress.slice(-4)}`}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <motion.button
                      whileTap={{ scale: 0.9 }}
                      onClick={() => setShowWalletAddress(!showWalletAddress)}
                      className="p-2 text-gray-600 hover:bg-gray-200 rounded-lg transition-colors"
                    >
                      {showWalletAddress ? <EyeOff size={16} /> : <Eye size={16} />}
                    </motion.button>
                    <motion.button
                      whileTap={{ scale: 0.9 }}
                      onClick={handleCopyAddress}
                      className="p-2 text-gray-600 hover:bg-gray-200 rounded-lg transition-colors"
                    >
                      <Copy size={16} />
                    </motion.button>
                  </div>
                </div>
                {copiedAddress && (
                  <motion.p
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-xs text-green-600 mt-2"
                  >
                    Address copied to clipboard!
                  </motion.p>
                )}
              </div>

              {/* Wallet Features */}
              <div className="space-y-2 blur-sm">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Shield size={16} className="text-purple-600" />
                  <span>Secure blockchain transactions</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <TrendingUp size={16} className="text-purple-600" />
                  <span>Track Eco-Coin value</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Coins size={16} className="text-purple-600" />
                  <span>Stake and earn rewards</span>
                </div>
              </div>

              <motion.button
                whileTap={{ scale: 0.95 }}
                className="w-full mt-4 p-3 bg-purple-100 text-purple-600 rounded-lg font-medium text-sm"
              >
                Learn More About EcoWallet
              </motion.button>

              {/* Transaction History Preview */}
              <div className="mt-4 pt-4 border-t border-gray-200">
                <h4 className="font-medium text-gray-800 mb-3">Recent Transactions</h4>
                <div className="space-y-2">
                  <div className="flex items-center justify-between p-2 bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                        <Trophy size={16} className="text-green-600" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-800">Challenge Reward</p>
                        <p className="text-xs text-gray-500">2 hours ago</p>
                      </div>
                    </div>
                    <span className="text-sm font-bold text-green-600">+200</span>
                  </div>
                  
                  <div className="flex items-center justify-between p-2 bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                        <Coins size={16} className="text-blue-600" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-800">Reward Redemption</p>
                        <p className="text-xs text-gray-500">Yesterday</p>
                      </div>
                    </div>
                    <span className="text-sm font-bold text-red-600">-500</span>
                  </div>
                  
                  <div className="flex items-center justify-between p-2 bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                        <TrendingUp size={16} className="text-purple-600" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-800">Staking Reward</p>
                        <p className="text-xs text-gray-500">3 days ago</p>
                      </div>
                    </div>
                    <span className="text-sm font-bold text-green-600">+50</span>
                  </div>
                </div>
                
                <motion.button
                  whileTap={{ scale: 0.95 }}
                  className="w-full mt-3 p-2 border border-purple-200 text-purple-600 rounded-lg text-sm font-medium"
                >
                  View All Transactions
                </motion.button>
              </div>
            </EcoCard>
          </motion.div>

          {/* Blockchain Staking Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.5 }}
          >
            <EcoCard className="p-4">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                    <TrendingUp size={24} className="text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-800">EcoStaking</h3>
                    <p className="text-sm text-gray-600">Earn passive rewards</p>
                  </div>
                </div>
                <span className="px-3 py-1 bg-purple-100 text-purple-600 text-xs font-medium rounded-full">
                  Coming Soon
                </span>
              </div>

              {/* Staking Stats */}
              <div className="grid grid-cols-2 gap-3 mb-4 blur-sm">
                <div className="bg-purple-50 rounded-lg p-3 text-center">
                  <p className="text-2xl font-bold text-purple-600">1,000</p>
                  <p className="text-xs text-gray-600">Staked Coins</p>
                </div>
                <div className="bg-green-50 rounded-lg p-3 text-center">
                  <p className="text-2xl font-bold text-green-600">12.5%</p>
                  <p className="text-xs text-gray-600">APY</p>
                </div>
              </div>

              {/* Staking Progress */}
              <div className="mb-4 blur-sm">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm font-medium text-gray-800">Staking Progress</p>
                  <p className="text-sm text-gray-600">1,000 / 5,000</p>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-gradient-to-r from-purple-500 to-pink-500 h-2 rounded-full" style={{width: '20%'}}></div>
                </div>
              </div>

              <div className="space-y-2">
                <motion.button
                  whileTap={{ scale: 0.95 }}
                  className="w-full p-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg font-medium text-sm"
                >
                  Stake More Coins
                </motion.button>
                <motion.button
                  whileTap={{ scale: 0.95 }}
                  className="w-full p-3 border border-purple-200 text-purple-600 rounded-lg text-sm font-medium"
                >
                  View Staking History
                </motion.button>
              </div>
            </EcoCard>
          </motion.div>

          {/* NFT Collection Preview */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.6 }}
          >
            <EcoCard className="p-4">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center">
                    <Trophy size={24} className="text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-800">EcoNFTs</h3>
                    <p className="text-sm text-gray-600">Digital collectibles</p>
                  </div>
                </div>
                <span className="px-3 py-1 bg-purple-100 text-purple-600 text-xs font-medium rounded-full">
                  Coming Soon
                </span>
              </div>

              {/* NFT Grid */}
              <div className="grid grid-cols-3 gap-2 mb-4">
                <div className="aspect-square bg-gradient-to-br from-green-400 to-blue-500 rounded-lg flex items-center justify-center blur-sm">
                  <Leaf size={24} className="text-white" />
                </div>
                <div className="aspect-square bg-gradient-to-br from-purple-400 to-pink-500 rounded-lg flex items-center justify-center blur-sm">
                  <Trophy size={24} className="text-white" />
                </div>
                <div className="aspect-square bg-gradient-to-br from-orange-400 to-red-500 rounded-lg flex items-center justify-center blur-sm">
                  <Flame size={24} className="text-white" />
                </div>
                <div className="aspect-square bg-gradient-to-br from-cyan-400 to-blue-500 rounded-lg flex items-center justify-center blur-sm">
                  <Coins size={24} className="text-white" />
                </div>
                <div className="aspect-square bg-gradient-to-br from-indigo-400 to-purple-500 rounded-lg flex items-center justify-center blur-sm">
                  <Shield size={24} className="text-white" />
                </div>
                <div className="aspect-square border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center blur-sm">
                  <span className="text-gray-400 text-xs font-medium">+</span>
                </div>
              </div>

              <motion.button
                whileTap={{ scale: 0.95 }}
                className="w-full p-3 bg-blue-100 text-blue-600 rounded-lg font-medium text-sm"
              >
                View NFT Collection
              </motion.button>
            </EcoCard>
          </motion.div>

          {/* Profile Menu Items */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.4 }}
          >
            <div className="space-y-3">
              {profileMenuItems.map((item, index) => {
                const Icon = item.icon;
                return (
                  <motion.button
                    key={item.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.2, delay: 0.5 + index * 0.1 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => {
                      if (item.id === 'wallet') {
                        // Show coming soon message for wallet
                        alert('EcoWallet blockchain features are coming soon!');
                      } else {
                        // Handle other menu items
                        console.log(`Navigate to ${item.id}`);
                      }
                    }}
                    className="w-full bg-white rounded-lg p-4 border border-gray-200 hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 ${item.bgColor} rounded-lg flex items-center justify-center`}>
                          <Icon size={20} className={item.color} />
                        </div>
                        <div className="text-left">
                          <h4 className="font-medium text-gray-800">{item.label}</h4>
                          <p className="text-sm text-gray-600">{item.description}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        {item.badge && (
                          <span className="px-2 py-1 bg-purple-100 text-purple-600 text-xs font-medium rounded-full">
                            {item.badge}
                          </span>
                        )}
                        <ChevronRight size={20} className="text-gray-400" />
                      </div>
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </motion.div>
        </div>

        <BottomNav activeTab="profile" />
      </div>
    </ResponsiveLayout>
  );
};

export default Profile;
