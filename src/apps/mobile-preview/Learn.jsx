import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Search, Filter, Clock, BookOpen, Play, Lock } from 'lucide-react';
import ResponsiveLayout from '../../components/ResponsiveLayout';
import BottomNav from '../../components/BottomNav';
import EcoCard from '../../components/EcoCard';
import { useAppStore } from '../../stores/useAppStore';

const Learn = () => {
  const navigate = useNavigate();
  const { learningModules, updateLearningProgress } = useAppStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = ['all', 'Waste Management', 'Energy', 'Lifestyle', 'Food', 'Transportation'];

  const filteredModules = learningModules.filter(module => {
    const matchesSearch = module.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         module.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || module.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleStartLesson = (moduleId) => {
    // Simulate starting a lesson
    const module = learningModules.find(m => m.id === moduleId);
    if (module && module.progress === 0) {
      updateLearningProgress(moduleId, 10);
    }
    // In a real app, this would navigate to the lesson content
    alert(`Starting lesson: ${module.title}`);
  };

  const getProgressColor = (progress) => {
    if (progress === 0) return 'bg-gray-200';
    if (progress < 50) return 'bg-yellow-500';
    if (progress < 100) return 'bg-blue-500';
    return 'bg-green-500';
  };

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'Beginner': return 'text-green-600 bg-green-50';
      case 'Intermediate': return 'text-yellow-600 bg-yellow-50';
      case 'Advanced': return 'text-red-600 bg-red-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  return (
    <ResponsiveLayout title="Learning Modules" showHeader={false}>
      <div className="flex flex-col h-full pb-20">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="px-6 py-4 bg-white border-b border-gray-100"
        >
          <h1 className="text-2xl font-bold text-gray-800 mb-4">Learn & Grow</h1>
          
          {/* Search Bar */}
          <div className="relative mb-4">
            <Search size={20} className="absolute left-3 top-3 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search learning modules..."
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
                className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                  selectedCategory === category
                    ? 'bg-eco-green-600 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {category}
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Learning Modules List */}
        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
          {filteredModules.map((module, index) => (
            <motion.div
              key={module.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
            >
              <EcoCard className="overflow-hidden">
                <div className="relative">
                  <img 
                    src={module.thumbnail} 
                    alt={module.title}
                    className="w-full h-32 object-cover rounded-t-xl"
                  />
                  {module.progress === 0 && (
                    <div className="absolute inset-0 bg-black bg-opacity-40 rounded-t-xl flex items-center justify-center">
                      <Lock size={24} className="text-white" />
                    </div>
                  )}
                  <div className="absolute top-2 right-2">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(module.difficulty)}`}>
                      {module.difficulty}
                    </span>
                  </div>
                </div>

                <div className="space-y-3 p-4">
                  <div>
                    <h3 className="font-semibold text-gray-800 line-clamp-1">{module.title}</h3>
                    <p className="text-sm text-gray-600 line-clamp-2 mt-1">{module.description}</p>
                  </div>

                  <div className="flex items-center justify-between text-sm text-gray-500">
                    <div className="flex items-center gap-1">
                      <BookOpen size={14} />
                      <span>{module.lessons} lessons</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock size={14} />
                      <span>{module.duration}</span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between text-xs text-gray-500">
                      <span>Progress</span>
                      <span>{module.progress}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${module.progress}%` }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className={`${getProgressColor(module.progress)} h-2 rounded-full`}
                      />
                    </div>
                  </div>

                  <motion.button
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleStartLesson(module.id)}
                    className={`w-full py-2 px-4 rounded-lg font-medium transition-colors flex items-center justify-center gap-2 ${
                      module.progress === 0
                        ? 'bg-eco-green-600 text-white hover:bg-eco-green-700'
                        : module.progress === 100
                        ? 'bg-green-100 text-green-700'
                        : 'bg-blue-100 text-blue-700'
                    }`}
                  >
                    {module.progress === 0 ? (
                      <>
                        <Play size={16} />
                        Start Learning
                      </>
                    ) : module.progress === 100 ? (
                      'Completed'
                    ) : (
                      'Continue Learning'
                    )}
                  </motion.button>
                </div>
              </EcoCard>
            </motion.div>
          ))}

          {filteredModules.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-8"
            >
              <BookOpen size={48} className="text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500">No learning modules found</p>
            </motion.div>
          )}
        </div>

        <BottomNav activeTab="learn" />
      </div>
    </ResponsiveLayout>
  );
};

export default Learn;
