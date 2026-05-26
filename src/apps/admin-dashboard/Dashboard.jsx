import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { 
  Users, 
  Trophy, 
  Calendar, 
  Coins, 
  TrendingUp, 
  Activity,
  UserCheck,
  Store,
  ArrowRight,
  BookOpen,
  RefreshCcw,
  BarChart3,
  MapPin,
  Clock,
  Award,
  Zap,
  Leaf
} from 'lucide-react';
import Sidebar from '../../components/Sidebar';
import StatsCard from '../../components/StatsCard';
import { useAppStore } from '../../stores/useAppStore';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const { users, challenges, events, vendors, swapGoods, learningModules, currentUser } = useAppStore();

  const stats = [
    {
      title: 'Total Users',
      value: users.length.toLocaleString(),
      icon: Users,
      trend: 12,
      color: 'eco-green'
    },
    {
      title: 'Active Challenges',
      value: challenges.filter(c => c.status === 'active').length,
      icon: Trophy,
      trend: 8,
      color: 'eco-blue'
    },
    {
      title: 'Events This Month',
      value: events.filter(e => e.status === 'upcoming' || e.status === 'ongoing').length,
      icon: Calendar,
      trend: 15,
      color: 'purple'
    },
    {
      title: 'Coins Distributed',
      value: users.reduce((sum, user) => sum + user.ecoCoins, 0).toLocaleString(),
      icon: Coins,
      trend: 23,
      color: 'orange'
    }
  ];

  const recentActivity = [
    {
      id: 1,
      user: 'Sarah Chen',
      action: 'completed challenge',
      target: 'Plastic-Free Week',
      time: '2 hours ago',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b332c3cd?w=150&h=150&fit=crop&crop=face'
    },
    {
      id: 2,
      user: 'Mike Johnson',
      action: 'joined event',
      target: 'Community Beach Cleanup',
      time: '3 hours ago',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face'
    },
    {
      id: 3,
      user: 'Emma Wilson',
      action: 'redeemed reward',
      target: 'Coffee Shop Voucher',
      time: '5 hours ago',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face'
    },
    {
      id: 4,
      user: 'Alex Thompson',
      action: 'completed learning',
      target: 'Introduction to Recycling',
      time: '6 hours ago',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face'
    }
  ];

  const pendingVendors = vendors.filter(v => v.status === 'pending');
  const upcomingEvents = events.filter(e => e.status === 'upcoming' || e.status === 'ongoing').slice(0, 3);
  const activeChallenges = challenges.filter(c => c.status === 'active').slice(0, 3);

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <Sidebar activeTab="dashboard" />
      
      <div className="flex-1 admin-container">
        {/* Top Navigation */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="bg-white border-b border-gray-200 px-8 py-4"
        >
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-800">Dashboard</h1>
              <p className="text-gray-600">Welcome back, {currentUser?.name || 'Admin'}</p>
            </div>
            <div className="flex items-center gap-4">
              <motion.button
                whileTap={{ scale: 0.98 }}
                className="relative p-2 text-gray-600 hover:text-gray-800"
              >
                <Activity size={20} />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
              </motion.button>
              <div className="flex items-center gap-3">
                <img 
                  src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face" 
                  alt="Admin"
                  className="w-10 h-10 rounded-full"
                />
                <div>
                  <p className="font-medium text-gray-800">{currentUser?.name || 'Admin'}</p>
                  <p className="text-xs text-gray-500">Administrator</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        <div className="p-8">
          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
              >
                <StatsCard {...stat} />
              </motion.div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Recent User Activity */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: 0.4 }}
              className="bg-white rounded-xl border border-gray-200 p-6"
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-semibold text-gray-800">Recent User Activity</h2>
                <motion.button
                  whileTap={{ scale: 0.98 }}
                  onClick={() => navigate('/admin/users')}
                  className="text-eco-green-600 hover:text-eco-green-700 text-sm font-medium flex items-center gap-1"
                >
                  View All
                  <ArrowRight size={16} />
                </motion.button>
              </div>
              
              <div className="space-y-4">
                {recentActivity.map((activity, index) => (
                  <motion.div
                    key={activity.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: 0.5 + index * 0.1 }}
                    className="flex items-center gap-3 p-3 hover:bg-gray-50 rounded-lg transition-colors"
                  >
                    <img 
                      src={activity.avatar} 
                      alt={activity.user}
                      className="w-10 h-10 rounded-full"
                    />
                    <div className="flex-1">
                      <p className="text-sm text-gray-800">
                        <span className="font-medium">{activity.user}</span>
                        <span className="text-gray-600"> {activity.action} </span>
                        <span className="font-medium text-eco-green-600">{activity.target}</span>
                      </p>
                      <p className="text-xs text-gray-500">{activity.time}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Pending Vendor Applications */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: 0.4 }}
              className="bg-white rounded-xl border border-gray-200 p-6"
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-semibold text-gray-800">Pending Vendor Applications</h2>
                <motion.button
                  whileTap={{ scale: 0.98 }}
                  onClick={() => navigate('/admin/vendors')}
                  className="text-eco-green-600 hover:text-eco-green-700 text-sm font-medium flex items-center gap-1"
                >
                  View All
                  <ArrowRight size={16} />
                </motion.button>
              </div>
              
              <div className="space-y-4">
                {pendingVendors.map((vendor, index) => (
                  <motion.div
                    key={vendor.id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: 0.5 + index * 0.1 }}
                    className="border border-gray-200 rounded-lg p-4"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="font-medium text-gray-800">{vendor.name}</h3>
                        <p className="text-sm text-gray-600">{vendor.category}</p>
                      </div>
                      <span className="px-2 py-1 bg-yellow-100 text-yellow-700 rounded-full text-xs font-medium">
                        Pending
                      </span>
                    </div>
                    
                    <p className="text-sm text-gray-600 mb-3 line-clamp-2">{vendor.description}</p>
                    
                    <div className="flex items-center justify-between">
                      <p className="text-xs text-gray-500">Applied: {vendor.applicationDate}</p>
                      <div className="flex gap-2">
                        <motion.button
                          whileTap={{ scale: 0.95 }}
                          onClick={() => {/* Handle approve */}}
                          className="px-3 py-1 bg-eco-green-600 text-white rounded-lg text-xs font-medium hover:bg-eco-green-700"
                        >
                          Approve
                        </motion.button>
                        <motion.button
                          whileTap={{ scale: 0.95 }}
                          onClick={() => {/* Handle reject */}}
                          className="px-3 py-1 bg-red-600 text-white rounded-lg text-xs font-medium hover:bg-red-700"
                        >
                          Reject
                        </motion.button>
                      </div>
                    </div>
                  </motion.div>
                ))}
                
                {pendingVendors.length === 0 && (
                  <div className="text-center py-8">
                    <Store size={48} className="text-gray-300 mx-auto mb-4" />
                    <p className="text-gray-500">No pending applications</p>
                  </div>
                )}
              </div>
            </motion.div>
          </div>

          {/* Content Preview Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6 mt-8">
            
            {/* Users Preview */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.5 }}
              className="bg-white rounded-xl border border-gray-200 p-6"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                    <Users size={20} className="text-blue-600" />
                  </div>
                  <h2 className="text-lg font-semibold text-gray-800">Users</h2>
                </div>
                <motion.button
                  whileTap={{ scale: 0.98 }}
                  onClick={() => navigate('/admin/users')}
                  className="text-eco-green-600 hover:text-eco-green-700 text-sm font-medium flex items-center gap-1"
                >
                  View All <ArrowRight size={16} />
                </motion.button>
              </div>
              <div className="space-y-3">
                {users.slice(0, 4).map((user) => (
                  <div key={user.id} className="flex items-center gap-3 p-2 hover:bg-gray-50 rounded-lg">
                    <img src={user.avatar} alt={user.name} className="w-8 h-8 rounded-full" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-800 truncate">{user.name}</p>
                      <p className="text-xs text-gray-500">{user.level}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-eco-green-600">{user.ecoCoins}</p>
                      <p className="text-xs text-gray-500">coins</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Learning Modules Preview */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.6 }}
              className="bg-white rounded-xl border border-gray-200 p-6"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                    <BookOpen size={20} className="text-purple-600" />
                  </div>
                  <h2 className="text-lg font-semibold text-gray-800">Learning Content</h2>
                </div>
                <motion.button
                  whileTap={{ scale: 0.98 }}
                  onClick={() => navigate('/admin/learning')}
                  className="text-eco-green-600 hover:text-eco-green-700 text-sm font-medium flex items-center gap-1"
                >
                  View All <ArrowRight size={16} />
                </motion.button>
              </div>
              <div className="space-y-3">
                {learningModules.slice(0, 3).map((module) => (
                  <div key={module.id} className="flex items-start gap-3 p-2 hover:bg-gray-50 rounded-lg">
                    <img src={module.thumbnail} alt={module.title} className="w-12 h-12 rounded-lg object-cover" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-800 truncate">{module.title}</p>
                      <p className="text-xs text-gray-500">{module.category} • {module.duration}</p>
                      <div className="mt-1 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-purple-500 rounded-full" 
                          style={{ width: `${module.progress}%` }}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Challenges Preview */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.7 }}
              className="bg-white rounded-xl border border-gray-200 p-6"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center">
                    <Trophy size={20} className="text-yellow-600" />
                  </div>
                  <h2 className="text-lg font-semibold text-gray-800">Challenges</h2>
                </div>
                <motion.button
                  whileTap={{ scale: 0.98 }}
                  onClick={() => navigate('/admin/challenges')}
                  className="text-eco-green-600 hover:text-eco-green-700 text-sm font-medium flex items-center gap-1"
                >
                  View All <ArrowRight size={16} />
                </motion.button>
              </div>
              <div className="space-y-3">
                {activeChallenges.map((challenge) => (
                  <div key={challenge.id} className="flex items-start gap-3 p-2 hover:bg-gray-50 rounded-lg">
                    <img src={challenge.image} alt={challenge.title} className="w-12 h-12 rounded-lg object-cover" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-800 truncate">{challenge.title}</p>
                      <p className="text-xs text-gray-500">{challenge.participants} participants</p>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-xs px-2 py-0.5 bg-eco-green-100 text-eco-green-700 rounded-full">
                          {challenge.reward} coins
                        </span>
                        <span className="text-xs text-gray-500">{challenge.difficulty}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Events Preview */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.8 }}
              className="bg-white rounded-xl border border-gray-200 p-6"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                    <Calendar size={20} className="text-red-600" />
                  </div>
                  <h2 className="text-lg font-semibold text-gray-800">Events</h2>
                </div>
                <motion.button
                  whileTap={{ scale: 0.98 }}
                  onClick={() => navigate('/admin/events')}
                  className="text-eco-green-600 hover:text-eco-green-700 text-sm font-medium flex items-center gap-1"
                >
                  View All <ArrowRight size={16} />
                </motion.button>
              </div>
              <div className="space-y-3">
                {upcomingEvents.map((event) => (
                  <div key={event.id} className="flex items-start gap-3 p-2 hover:bg-gray-50 rounded-lg">
                    <img src={event.image} alt={event.title} className="w-12 h-12 rounded-lg object-cover" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-800 truncate">{event.title}</p>
                      <p className="text-xs text-gray-500">{event.date} • {event.time}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-xs px-2 py-0.5 bg-blue-100 text-blue-700 rounded-full">
                          {event.participants}/{event.maxParticipants} joined
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Swap Goods Preview */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.9 }}
              className="bg-white rounded-xl border border-gray-200 p-6"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-teal-100 rounded-lg flex items-center justify-center">
                    <RefreshCcw size={20} className="text-teal-600" />
                  </div>
                  <h2 className="text-lg font-semibold text-gray-800">Swap Goods</h2>
                </div>
                <motion.button
                  whileTap={{ scale: 0.98 }}
                  onClick={() => navigate('/admin/swap')}
                  className="text-eco-green-600 hover:text-eco-green-700 text-sm font-medium flex items-center gap-1"
                >
                  View All <ArrowRight size={16} />
                </motion.button>
              </div>
              <div className="space-y-3">
                {swapGoods.slice(0, 3).map((item) => (
                  <div key={item.id} className="flex items-start gap-3 p-2 hover:bg-gray-50 rounded-lg">
                    <img src={item.image} alt={item.title} className="w-12 h-12 rounded-lg object-cover" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-800 truncate">{item.title}</p>
                      <p className="text-xs text-gray-500">{item.category} • {item.condition}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <MapPin size={12} className="text-gray-400" />
                        <span className="text-xs text-gray-500">{item.location}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Reports Preview */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 1.0 }}
              className="bg-white rounded-xl border border-gray-200 p-6"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-indigo-100 rounded-lg flex items-center justify-center">
                    <BarChart3 size={20} className="text-indigo-600" />
                  </div>
                  <h2 className="text-lg font-semibold text-gray-800">Reports</h2>
                </div>
                <motion.button
                  whileTap={{ scale: 0.98 }}
                  onClick={() => navigate('/admin/reports')}
                  className="text-eco-green-600 hover:text-eco-green-700 text-sm font-medium flex items-center gap-1"
                >
                  View All <ArrowRight size={16} />
                </motion.button>
              </div>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3 bg-indigo-50 rounded-lg">
                    <div className="flex items-center gap-2 mb-1">
                      <Users size={14} className="text-indigo-600" />
                      <span className="text-xs text-gray-600">New Users</span>
                    </div>
                    <p className="text-lg font-bold text-indigo-700">+24</p>
                    <p className="text-xs text-gray-500">This week</p>
                  </div>
                  <div className="p-3 bg-green-50 rounded-lg">
                    <div className="flex items-center gap-2 mb-1">
                      <Leaf size={14} className="text-eco-green-600" />
                      <span className="text-xs text-gray-600">Eco Impact</span>
                    </div>
                    <p className="text-lg font-bold text-eco-green-700">1.2k</p>
                    <p className="text-xs text-gray-500">kg CO2 saved</p>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Challenges Completed</span>
                    <span className="font-medium text-gray-800">156</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Events Attended</span>
                    <span className="font-medium text-gray-800">89</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Items Swapped</span>
                    <span className="font-medium text-gray-800">42</span>
                  </div>
                </div>
              </div>
            </motion.div>

          </div>

          {/* Quick Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 1.1 }}
            className="mt-8 bg-white rounded-xl border border-gray-200 p-6"
          >
            <h2 className="text-lg font-semibold text-gray-800 mb-6">Quick Actions</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
              {[
                { icon: Users, label: 'Manage Users', path: '/admin/users' },
                { icon: BookOpen, label: 'Add Content', path: '/admin/learning' },
                { icon: Trophy, label: 'Create Challenge', path: '/admin/challenges' },
                { icon: Calendar, label: 'Add Event', path: '/admin/events' },
                { icon: Store, label: 'Review Vendors', path: '/admin/vendors' },
                { icon: RefreshCcw, label: 'Swap Items', path: '/admin/swap' },
                { icon: BarChart3, label: 'View Reports', path: '/admin/reports' }
              ].map((action, index) => {
                const Icon = action.icon;
                return (
                  <motion.button
                    key={action.label}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.2, delay: 1.2 + index * 0.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => navigate(action.path)}
                    className="flex flex-col items-center gap-3 p-4 border border-gray-200 rounded-lg hover:bg-gray-50 hover:border-eco-green-300 transition-colors"
                  >
                    <div className="w-12 h-12 bg-eco-green-100 rounded-lg flex items-center justify-center">
                      <Icon size={24} className="text-eco-green-600" />
                    </div>
                    <span className="text-sm font-medium text-gray-700 text-center">{action.label}</span>
                  </motion.button>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
