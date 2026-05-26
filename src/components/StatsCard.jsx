import React from 'react';
import { motion } from 'framer-motion';

const StatsCard = ({ title, value, icon: Icon, trend, color = 'eco-green' }) => {
  const colorClasses = {
    'eco-green': 'bg-eco-green-50 text-eco-green-600 border-eco-green-200',
    'eco-blue': 'bg-eco-blue-50 text-eco-blue-600 border-eco-blue-200',
    'purple': 'bg-purple-50 text-purple-600 border-purple-200',
    'orange': 'bg-orange-50 text-orange-600 border-orange-200'
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={`bg-white rounded-xl border ${colorClasses[color].split(' ')[2]} p-6`}
    >
      <div className="flex items-center justify-between">
        <div className="space-y-2">
          <p className="text-sm text-gray-600 font-medium">{title}</p>
          <p className="text-2xl font-bold text-gray-800">{value}</p>
          {trend && (
            <div className="flex items-center gap-1 text-sm">
              <span className={trend > 0 ? 'text-eco-green-600' : 'text-red-600'}>
                {trend > 0 ? '+' : ''}{trend}%
              </span>
              <span className="text-gray-500">from last month</span>
            </div>
          )}
        </div>
        <div className={`w-12 h-12 ${colorClasses[color].split(' ')[0]} rounded-lg flex items-center justify-center`}>
          <Icon size={24} className={colorClasses[color].split(' ')[1]} />
        </div>
      </div>
    </motion.div>
  );
};

export default StatsCard;
