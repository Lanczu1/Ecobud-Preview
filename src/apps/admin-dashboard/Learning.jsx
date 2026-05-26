import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { 
  BookOpen, 
  Search, 
  Filter, 
  Edit2, 
  Trash2, 
  Plus,
  Download,
  Clock,
  BarChart3,
  CheckCircle,
  AlertCircle,
  ChevronLeft,
  ChevronRight,
  Play,
  Users,
  Star
} from 'lucide-react';
import Sidebar from '../../components/Sidebar';
import { useAppStore } from '../../stores/useAppStore';

const LearningManagement = () => {
  const navigate = useNavigate();
  const { learningModules, currentUser } = useAppStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');
  const [filterDifficulty, setFilterDifficulty] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const categories = ['all', ...new Set(learningModules.map(m => m.category))];
  const difficulties = ['all', 'Beginner', 'Intermediate', 'Advanced'];

  const filteredModules = learningModules.filter(module => {
    const matchesSearch = module.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         module.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === 'all' || module.category === filterCategory;
    const matchesDifficulty = filterDifficulty === 'all' || module.difficulty === filterDifficulty;
    return matchesSearch && matchesCategory && matchesDifficulty;
  });

  const totalPages = Math.ceil(filteredModules.length / itemsPerPage);
  const paginatedModules = filteredModules.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const totalLessons = learningModules.reduce((sum, m) => sum + m.lessons, 0);
  const totalCompletedLessons = learningModules.reduce((sum, m) => sum + m.completedLessons, 0);
  const avgProgress = Math.round(totalCompletedLessons / totalLessons * 100);

  const stats = [
    { 
      title: 'Total Modules', 
      value: learningModules.length, 
      icon: BookOpen,
      bgColor: 'bg-purple-100',
      textColor: 'text-purple-600'
    },
    { 
      title: 'Total Lessons', 
      value: totalLessons, 
      icon: Play,
      bgColor: 'bg-blue-100',
      textColor: 'text-blue-600'
    },
    { 
      title: 'Avg Progress', 
      value: `${avgProgress}%`, 
      icon: BarChart3,
      bgColor: 'bg-green-100',
      textColor: 'text-green-600'
    },
    { 
      title: 'Completed', 
      value: totalCompletedLessons, 
      icon: CheckCircle,
      bgColor: 'bg-teal-100',
      textColor: 'text-teal-600'
    }
  ];

  const getDifficultyColor = (difficulty) => {
    switch(difficulty) {
      case 'Beginner': return 'bg-green-100 text-green-700';
      case 'Intermediate': return 'bg-yellow-100 text-yellow-700';
      case 'Advanced': return 'bg-red-100 text-red-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <Sidebar activeTab="learning" />
      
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
              <h1 className="text-2xl font-bold text-gray-800">Learning Content</h1>
              <p className="text-gray-600">Manage educational modules and courses</p>
            </div>
            <div className="flex items-center gap-4">
              <motion.button
                whileTap={{ scale: 0.98 }}
                className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg text-gray-600 hover:bg-gray-50"
              >
                <Download size={18} />
                <span className="text-sm font-medium">Export</span>
              </motion.button>
              <motion.button
                whileTap={{ scale: 0.98 }}
                className="flex items-center gap-2 px-4 py-2 bg-eco-green-600 text-white rounded-lg hover:bg-eco-green-700"
              >
                <Plus size={18} />
                <span className="text-sm font-medium">Add Module</span>
              </motion.button>
            </div>
          </div>
        </motion.div>

        <div className="p-8">
          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                className="bg-white rounded-xl border border-gray-200 p-6"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-500 mb-1">{stat.title}</p>
                    <p className="text-2xl font-bold text-gray-800">{stat.value}</p>
                  </div>
                  <div className={`w-12 h-12 ${stat.bgColor} rounded-lg flex items-center justify-center`}>
                    <stat.icon size={24} className={stat.textColor} />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Filters */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.4 }}
            className="bg-white rounded-xl border border-gray-200 p-4 mb-6"
          >
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <Search size={20} className="absolute left-3 top-3 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search modules by title or description..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-eco-green-500 focus:border-eco-green-500 outline-none"
                />
              </div>
              <div className="flex items-center gap-2">
                <Filter size={20} className="text-gray-400" />
                <select
                  value={filterCategory}
                  onChange={(e) => setFilterCategory(e.target.value)}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-eco-green-500 focus:border-eco-green-500 outline-none bg-white"
                >
                  {categories.map(cat => (
                    <option key={cat} value={cat}>
                      {cat === 'all' ? 'All Categories' : cat}
                    </option>
                  ))}
                </select>
                <select
                  value={filterDifficulty}
                  onChange={(e) => setFilterDifficulty(e.target.value)}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-eco-green-500 focus:border-eco-green-500 outline-none bg-white"
                >
                  {difficulties.map(diff => (
                    <option key={diff} value={diff}>
                      {diff === 'all' ? 'All Levels' : diff}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </motion.div>

          {/* Learning Modules Grid */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.5 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {paginatedModules.map((module, index) => (
              <motion.div
                key={module.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.2, delay: 0.6 + index * 0.05 }}
                className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow"
              >
                <div className="relative">
                  <img 
                    src={module.thumbnail} 
                    alt={module.title}
                    className="w-full h-40 object-cover"
                  />
                  <div className="absolute top-3 right-3">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(module.difficulty)}`}>
                      {module.difficulty}
                    </span>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4">
                    <p className="text-white text-sm font-medium">{module.category}</p>
                  </div>
                </div>
                
                <div className="p-5">
                  <h3 className="font-semibold text-gray-800 mb-2 line-clamp-1">{module.title}</h3>
                  <p className="text-sm text-gray-600 mb-4 line-clamp-2">{module.description}</p>
                  
                  <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                    <div className="flex items-center gap-1">
                      <Clock size={14} />
                      <span>{module.duration}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Play size={14} />
                      <span>{module.lessons} lessons</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Users size={14} />
                      <span>{module.completedLessons} completed</span>
                    </div>
                  </div>

                  {/* Progress Bar */}
                  <div className="mb-4">
                    <div className="flex items-center justify-between text-sm mb-1">
                      <span className="text-gray-600">Progress</span>
                      <span className="font-medium text-eco-green-600">{module.progress}%</span>
                    </div>
                    <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-eco-green-500 to-eco-green-600 rounded-full transition-all"
                        style={{ width: `${module.progress}%` }}
                      />
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                    <div className="flex items-center gap-1 text-sm text-gray-500">
                      <Star size={14} className="text-yellow-500" />
                      <span>{Math.round(module.progress / 10)}/10 rating</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <motion.button
                        whileTap={{ scale: 0.95 }}
                        className="p-2 text-gray-400 hover:text-eco-green-600 hover:bg-eco-green-50 rounded-lg transition-colors"
                      >
                        <Edit2 size={18} />
                      </motion.button>
                      <motion.button
                        whileTap={{ scale: 0.95 }}
                        className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                      >
                        <Trash2 size={18} />
                      </motion.button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {paginatedModules.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-12"
            >
              <BookOpen size={48} className="text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500">No learning modules found matching your search</p>
            </motion.div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.8 }}
              className="flex items-center justify-between mt-8 bg-white rounded-xl border border-gray-200 px-6 py-4"
            >
              <p className="text-sm text-gray-500">
                Showing {(currentPage - 1) * itemsPerPage + 1} to {Math.min(currentPage * itemsPerPage, filteredModules.length)} of {filteredModules.length} modules
              </p>
              <div className="flex items-center gap-2">
                <motion.button
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                  disabled={currentPage === 1}
                  className="p-2 rounded-lg border border-gray-300 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
                >
                  <ChevronLeft size={18} />
                </motion.button>
                <span className="px-4 py-2 text-sm font-medium text-gray-700">
                  Page {currentPage} of {totalPages}
                </span>
                <motion.button
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                  disabled={currentPage === totalPages}
                  className="p-2 rounded-lg border border-gray-300 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
                >
                  <ChevronRight size={18} />
                </motion.button>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
};

export default LearningManagement;
