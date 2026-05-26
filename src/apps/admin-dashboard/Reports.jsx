import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { 
  BarChart3, 
  Download, 
  Calendar,
  TrendingUp,
  TrendingDown,
  Users,
  Trophy,
  Coins,
  Leaf,
  RefreshCcw,
  Target,
  ArrowUpRight,
  ArrowDownRight,
  Filter,
  FileText,
  Printer,
  Share2,
  Clock,
  Activity,
  PieChart,
  BarChart,
  LineChart
} from 'lucide-react';
import Sidebar from '../../components/Sidebar';
import { useAppStore } from '../../stores/useAppStore';

const ReportsManagement = () => {
  const navigate = useNavigate();
  const { users, challenges, events, swapGoods, learningModules, vendors, currentUser } = useAppStore();
  const [dateRange, setDateRange] = useState('30days');
  const [reportType, setReportType] = useState('overview');

  const dateRanges = [
    { value: '7days', label: 'Last 7 Days' },
    { value: '30days', label: 'Last 30 Days' },
    { value: '90days', label: 'Last 90 Days' },
    { value: 'year', label: 'This Year' }
  ];

  const reportTypes = [
    { value: 'overview', label: 'Overview', icon: PieChart },
    { value: 'users', label: 'User Analytics', icon: Users },
    { value: 'engagement', label: 'Engagement', icon: Activity },
    { value: 'environmental', label: 'Environmental Impact', icon: Leaf }
  ];

  // Calculate metrics
  const totalUsers = users.length;
  const activeUsers = users.filter(u => u.streak > 0).length;
  const totalChallengesCompleted = users.reduce((sum, u) => sum + u.completedChallenges.length, 0);
  const totalEcoCoins = users.reduce((sum, u) => sum + u.ecoCoins, 0);
  const totalEventsAttended = events.reduce((sum, e) => sum + e.participants, 0);
  const totalItemsSwapped = swapGoods.length;
  const totalLessonsCompleted = learningModules.reduce((sum, m) => sum + m.completedLessons, 0);

  // Mock trend data (positive/negative)
  const trends = {
    users: { value: 12, positive: true },
    challenges: { value: 8, positive: true },
    coins: { value: 15, positive: true },
    events: { value: 5, positive: true },
    swaps: { value: -3, positive: false },
    learning: { value: 22, positive: true }
  };

  const stats = [
    { 
      title: 'Total Users', 
      value: totalUsers.toLocaleString(), 
      change: `+${trends.users.value}%`,
      positive: trends.users.positive,
      icon: Users,
      bgColor: 'bg-blue-100',
      textColor: 'text-blue-600'
    },
    { 
      title: 'Challenges Completed', 
      value: totalChallengesCompleted.toLocaleString(), 
      change: `+${trends.challenges.value}%`,
      positive: trends.challenges.positive,
      icon: Trophy,
      bgColor: 'bg-yellow-100',
      textColor: 'text-yellow-600'
    },
    { 
      title: 'Eco-Coins Earned', 
      value: totalEcoCoins.toLocaleString(), 
      change: `+${trends.coins.value}%`,
      positive: trends.coins.positive,
      icon: Coins,
      bgColor: 'bg-eco-green-100',
      textColor: 'text-eco-green-600'
    },
    { 
      title: 'Events Attended', 
      value: totalEventsAttended.toLocaleString(), 
      change: `+${trends.events.value}%`,
      positive: trends.events.positive,
      icon: Calendar,
      bgColor: 'bg-purple-100',
      textColor: 'text-purple-600'
    }
  ];

  // Activity data for chart
  const activityData = [
    { day: 'Mon', users: 45, challenges: 12, events: 8 },
    { day: 'Tue', users: 52, challenges: 15, events: 10 },
    { day: 'Wed', users: 48, challenges: 18, events: 12 },
    { day: 'Thu', users: 61, challenges: 22, events: 15 },
    { day: 'Fri', users: 55, challenges: 19, events: 11 },
    { day: 'Sat', users: 67, challenges: 25, events: 18 },
    { day: 'Sun', users: 58, challenges: 20, events: 14 }
  ];

  // Category breakdown
  const categoryData = [
    { name: 'Waste Reduction', value: 35, color: 'bg-eco-green-500' },
    { name: 'Transportation', value: 25, color: 'bg-blue-500' },
    { name: 'Energy', value: 20, color: 'bg-yellow-500' },
    { name: 'Food', value: 15, color: 'bg-orange-500' },
    { name: 'Other', value: 5, color: 'bg-gray-400' }
  ];

  // Recent reports
  const recentReports = [
    { 
      id: 1, 
      title: 'Monthly User Activity Report', 
      type: 'User Analytics', 
      date: '2024-05-25', 
      size: '2.4 MB',
      icon: Users
    },
    { 
      id: 2, 
      title: 'Q2 Environmental Impact Summary', 
      type: 'Environmental', 
      date: '2024-05-20', 
      size: '4.1 MB',
      icon: Leaf
    },
    { 
      id: 3, 
      title: 'Challenge Participation Analysis', 
      type: 'Engagement', 
      date: '2024-05-15', 
      size: '1.8 MB',
      icon: Trophy
    },
    { 
      id: 4, 
      title: 'Vendor Partnership Report', 
      type: 'Business', 
      date: '2024-05-10', 
      size: '3.2 MB',
      icon: Target
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <Sidebar activeTab="reports" />
      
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
              <h1 className="text-2xl font-bold text-gray-800">Reports & Analytics</h1>
              <p className="text-gray-600">View insights and generate reports</p>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <Filter size={18} className="text-gray-400" />
                <select
                  value={dateRange}
                  onChange={(e) => setDateRange(e.target.value)}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-eco-green-500 focus:border-eco-green-500 outline-none bg-white text-sm"
                >
                  {dateRanges.map(range => (
                    <option key={range.value} value={range.value}>
                      {range.label}
                    </option>
                  ))}
                </select>
              </div>
              <motion.button
                whileTap={{ scale: 0.98 }}
                className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg text-gray-600 hover:bg-gray-50"
              >
                <Printer size={18} />
                <span className="text-sm font-medium">Print</span>
              </motion.button>
              <motion.button
                whileTap={{ scale: 0.98 }}
                className="flex items-center gap-2 px-4 py-2 bg-eco-green-600 text-white rounded-lg hover:bg-eco-green-700"
              >
                <Download size={18} />
                <span className="text-sm font-medium">Export Report</span>
              </motion.button>
            </div>
          </div>
        </motion.div>

        <div className="p-8">
          {/* Report Type Tabs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.1 }}
            className="flex flex-wrap gap-2 mb-8"
          >
            {reportTypes.map((type) => {
              const Icon = type.icon;
              return (
                <motion.button
                  key={type.value}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setReportType(type.value)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    reportType === type.value
                      ? 'bg-eco-green-600 text-white'
                      : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  <Icon size={16} />
                  {type.label}
                </motion.button>
              );
            })}
          </motion.div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.2 + index * 0.1 }}
                className="bg-white rounded-xl border border-gray-200 p-6"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm text-gray-500 mb-1">{stat.title}</p>
                    <p className="text-2xl font-bold text-gray-800">{stat.value}</p>
                    <div className={`flex items-center gap-1 mt-2 text-sm ${stat.positive ? 'text-green-600' : 'text-red-600'}`}>
                      {stat.positive ? <ArrowUpRight size={16} /> : <ArrowDownRight size={16} />}
                      <span>{stat.change}</span>
                      <span className="text-gray-400">vs last period</span>
                    </div>
                  </div>
                  <div className={`w-12 h-12 ${stat.bgColor} rounded-lg flex items-center justify-center`}>
                    <stat.icon size={24} className={stat.textColor} />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Charts Row */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            {/* Activity Chart */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.6 }}
              className="bg-white rounded-xl border border-gray-200 p-6"
            >
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-lg font-semibold text-gray-800">Weekly Activity</h2>
                  <p className="text-sm text-gray-500">User engagement and completions</p>
                </div>
                <div className="flex items-center gap-4 text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                    <span className="text-gray-600">Users</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-eco-green-500"></div>
                    <span className="text-gray-600">Challenges</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-purple-500"></div>
                    <span className="text-gray-600">Events</span>
                  </div>
                </div>
              </div>
              
              {/* Bar Chart Visualization */}
              <div className="h-64 flex items-end gap-4">
                {activityData.map((data, index) => (
                  <div key={data.day} className="flex-1 flex flex-col items-center gap-2">
                    <div className="w-full flex gap-1 h-48 items-end">
                      <div 
                        className="flex-1 bg-blue-500 rounded-t transition-all hover:opacity-80"
                        style={{ height: `${(data.users / 70) * 100}%` }}
                        title={`Users: ${data.users}`}
                      />
                      <div 
                        className="flex-1 bg-eco-green-500 rounded-t transition-all hover:opacity-80"
                        style={{ height: `${(data.challenges / 30) * 100}%` }}
                        title={`Challenges: ${data.challenges}`}
                      />
                      <div 
                        className="flex-1 bg-purple-500 rounded-t transition-all hover:opacity-80"
                        style={{ height: `${(data.events / 20) * 100}%` }}
                        title={`Events: ${data.events}`}
                      />
                    </div>
                    <span className="text-xs text-gray-500 font-medium">{data.day}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Category Breakdown */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.7 }}
              className="bg-white rounded-xl border border-gray-200 p-6"
            >
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-lg font-semibold text-gray-800">Category Breakdown</h2>
                  <p className="text-sm text-gray-500">Challenge participation by category</p>
                </div>
                <PieChart size={20} className="text-gray-400" />
              </div>

              <div className="space-y-4">
                {categoryData.map((category) => (
                  <div key={category.name}>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-medium text-gray-700">{category.name}</span>
                      <span className="text-sm text-gray-500">{category.value}%</span>
                    </div>
                    <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${category.value}%` }}
                        transition={{ duration: 0.5, delay: 0.8 }}
                        className={`h-full ${category.color} rounded-full`}
                      />
                    </div>
                  </div>
                ))}
              </div>

              {/* Mini stats */}
              <div className="grid grid-cols-2 gap-4 mt-6 pt-6 border-t border-gray-100">
                <div className="text-center">
                  <p className="text-2xl font-bold text-eco-green-600">1.2k</p>
                  <p className="text-xs text-gray-500">kg CO2 Saved</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-blue-600">856</p>
                  <p className="text-xs text-gray-500">Items Recycled</p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Bottom Row */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Quick Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.8 }}
              className="bg-white rounded-xl border border-gray-200 p-6"
            >
              <h2 className="text-lg font-semibold text-gray-800 mb-4">Key Metrics</h2>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                      <Activity size={20} className="text-blue-600" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-800">Active Users</p>
                      <p className="text-xs text-gray-500">Last 30 days</p>
                    </div>
                  </div>
                  <p className="text-xl font-bold text-gray-800">{activeUsers}</p>
                </div>
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                      <RefreshCcw size={20} className="text-green-600" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-800">Items Swapped</p>
                      <p className="text-xs text-gray-500">Total trades</p>
                    </div>
                  </div>
                  <p className="text-xl font-bold text-gray-800">{totalItemsSwapped}</p>
                </div>
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                      <Target size={20} className="text-purple-600" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-800">Lessons Completed</p>
                      <p className="text-xs text-gray-500">Learning progress</p>
                    </div>
                  </div>
                  <p className="text-xl font-bold text-gray-800">{totalLessonsCompleted}</p>
                </div>
              </div>
            </motion.div>

            {/* Recent Reports */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.9 }}
              className="bg-white rounded-xl border border-gray-200 p-6 lg:col-span-2"
            >
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-gray-800">Recent Reports</h2>
                <motion.button
                  whileTap={{ scale: 0.98 }}
                  className="text-eco-green-600 hover:text-eco-green-700 text-sm font-medium"
                >
                  View All
                </motion.button>
              </div>
              
              <div className="space-y-3">
                {recentReports.map((report, index) => {
                  const Icon = report.icon;
                  return (
                    <motion.div
                      key={report.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.2, delay: 1 + index * 0.05 }}
                      className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-eco-green-100 rounded-lg flex items-center justify-center">
                          <Icon size={20} className="text-eco-green-600" />
                        </div>
                        <div>
                          <p className="font-medium text-gray-800">{report.title}</p>
                          <div className="flex items-center gap-2 text-sm text-gray-500">
                            <span>{report.type}</span>
                            <span>•</span>
                            <span>{report.date}</span>
                            <span>•</span>
                            <span>{report.size}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <motion.button
                          whileTap={{ scale: 0.95 }}
                          className="p-2 text-gray-400 hover:text-eco-green-600 hover:bg-eco-green-50 rounded-lg transition-colors"
                          title="Download"
                        >
                          <Download size={18} />
                        </motion.button>
                        <motion.button
                          whileTap={{ scale: 0.95 }}
                          className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                          title="Share"
                        >
                          <Share2 size={18} />
                        </motion.button>
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              {/* Generate New Report */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 1.2 }}
                className="mt-6 p-4 bg-eco-green-50 border border-eco-green-200 rounded-lg"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-eco-green-600 rounded-lg flex items-center justify-center">
                      <FileText size={20} className="text-white" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-800">Generate Custom Report</p>
                      <p className="text-sm text-gray-600">Create a report with your selected filters</p>
                    </div>
                  </div>
                  <motion.button
                    whileTap={{ scale: 0.98 }}
                    className="px-4 py-2 bg-eco-green-600 text-white rounded-lg hover:bg-eco-green-700 text-sm font-medium"
                  >
                    Create Report
                  </motion.button>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReportsManagement;
