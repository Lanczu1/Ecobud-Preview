import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Users, 
  BookOpen, 
  Trophy, 
  Calendar, 
  Store, 
  ArrowLeftRight, 
  FileText 
} from 'lucide-react';

const Sidebar = ({ activeTab }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard', path: '/admin' },
    { id: 'users', icon: Users, label: 'Users', path: '/admin/users' },
    { id: 'learning', icon: BookOpen, label: 'Learning Content', path: '/admin/learning' },
    { id: 'challenges', icon: Trophy, label: 'Challenges', path: '/admin/challenges' },
    { id: 'events', icon: Calendar, label: 'Events', path: '/admin/events' },
    { id: 'vendors', icon: Store, label: 'Vendors', path: '/admin/vendors' },
    { id: 'swap', icon: ArrowLeftRight, label: 'Swap Goods', path: '/admin/swap' },
    { id: 'reports', icon: FileText, label: 'Reports', path: '/admin/reports' }
  ];

  return (
    <motion.div
      initial={{ x: -300 }}
      animate={{ x: 0 }}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      className="w-64 bg-white border-r border-gray-200 h-screen sticky top-0"
    >
      <div className="p-6">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 bg-eco-green-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-xl">E</span>
          </div>
          <div>
            <h1 className="font-bold text-gray-800">ECOBUD</h1>
            <p className="text-xs text-gray-500">Admin Panel</p>
          </div>
        </div>

        <nav className="space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id || location.pathname === item.path;
            
            return (
              <motion.button
                key={item.id}
                whileTap={{ scale: 0.98 }}
                onClick={() => navigate(item.path)}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
                  isActive
                    ? 'bg-eco-green-50 text-eco-green-600 border-l-4 border-eco-green-600'
                    : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                <Icon size={18} />
                <span className="font-medium">{item.label}</span>
              </motion.button>
            );
          })}
        </nav>
      </div>

      <div className="absolute bottom-0 left-0 right-0 p-6 border-t border-gray-200">
        <motion.button
          whileTap={{ scale: 0.98 }}
          onClick={() => navigate('/')}
          className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-gray-600 hover:bg-gray-50 transition-colors"
        >
          <ArrowLeftRight size={18} />
          <span className="font-medium">Back to App</span>
        </motion.button>
      </div>
    </motion.div>
  );
};

export default Sidebar;
