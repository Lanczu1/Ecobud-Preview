import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Search, Filter, MapPin, User, ArrowLeftRight, Package } from 'lucide-react';
import ResponsiveLayout from '../../components/ResponsiveLayout';
import BottomNav from '../../components/BottomNav';
import EcoCard from '../../components/EcoCard';
import { useAppStore } from '../../stores/useAppStore';

const Swap = () => {
  const navigate = useNavigate();
  const { swapGoods, swapItem } = useAppStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = ['all', 'Books', 'Plants', 'Sports', 'Kitchen', 'Electronics', 'Clothing'];

  const filteredGoods = swapGoods.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         item.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleSwapItem = (itemId) => {
    swapItem(itemId);
  };

  const getConditionColor = (condition) => {
    switch (condition) {
      case 'Like New': return 'text-green-600 bg-green-50';
      case 'Excellent': return 'text-blue-600 bg-blue-50';
      case 'Good': return 'text-yellow-600 bg-yellow-50';
      case 'Fair': return 'text-orange-600 bg-orange-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  return (
    <ResponsiveLayout title="Swap Goods" showHeader={false}>
      <div className="flex flex-col h-full pb-20">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="px-6 py-4 bg-white border-b border-gray-100"
        >
          <h1 className="text-2xl font-bold text-gray-800 mb-4">Swap Goods</h1>
          
          {/* Search Bar */}
          <div className="relative mb-4">
            <Search size={20} className="absolute left-3 top-3 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search for items to swap..."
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
                <Package size={12} />
                {category}
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Swap Items Grid */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          <div className="grid grid-cols-2 gap-4">
            {filteredGoods.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
              >
                <EcoCard className="overflow-hidden">
                  <div className="relative">
                    <img 
                      src={item.image} 
                      alt={item.title}
                      className="w-full h-24 object-cover rounded-t-xl"
                    />
                    <div className="absolute top-1 right-1">
                      <span className={`px-1.5 py-0.5 rounded-full text-xs font-medium ${getConditionColor(item.condition)}`}>
                        {item.condition}
                      </span>
                    </div>
                  </div>

                  <div className="p-3 space-y-2">
                    <div>
                      <h3 className="font-medium text-gray-800 text-sm line-clamp-1">{item.title}</h3>
                      <p className="text-xs text-gray-600 line-clamp-2">{item.description}</p>
                    </div>

                    <div className="flex items-center gap-1 text-xs text-gray-500">
                      <MapPin size={10} />
                      <span>{item.location}</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <img 
                        src={item.ownerAvatar} 
                        alt={item.owner}
                        className="w-6 h-6 rounded-full"
                      />
                      <span className="text-xs text-gray-600 truncate">{item.owner}</span>
                    </div>

                    <motion.button
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleSwapItem(item.id)}
                      className="w-full btn-small-mobile btn-primary-mobile flex items-center justify-center gap-1"
                    >
                      <ArrowLeftRight size={12} />
                      Swap
                    </motion.button>
                  </div>
                </EcoCard>
              </motion.div>
            ))}
          </div>

          {filteredGoods.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-8"
            >
              <Package size={48} className="text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500">No items found</p>
              <p className="text-sm text-gray-400 mt-2">Try adjusting your search or filters</p>
            </motion.div>
          )}
        </div>

        {/* Swap Info Bar */}
        <motion.div
          initial={{ y: 100 }}
          animate={{ y: 0 }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          className="px-6 py-3 bg-white border-t border-gray-100"
        >
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-1 text-gray-600">
              <Package size={16} />
              <span>{filteredGoods.length} items available</span>
            </div>
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => alert('Add your item for swap feature coming soon!')}
              className="px-3 py-1 bg-eco-green-600 text-white rounded-lg text-xs font-medium"
            >
              + Add Item
            </motion.button>
          </div>
        </motion.div>

        <BottomNav activeTab="community" />
      </div>
    </ResponsiveLayout>
  );
};

export default Swap;
