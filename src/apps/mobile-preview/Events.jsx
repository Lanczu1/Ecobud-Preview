import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Search, Filter, Calendar, MapPin, Users, Clock, Star } from 'lucide-react';
import ResponsiveLayout from '../../components/ResponsiveLayout';
import BottomNav from '../../components/BottomNav';
import EventCard from '../../components/EventCard';
import { useAppStore } from '../../stores/useAppStore';

const Events = () => {
  const navigate = useNavigate();
  const { events, joinEvent, currentUser } = useAppStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = ['all', 'Cleanup', 'Workshop', 'Planting', 'Market', 'Education'];

  const tabs = [
    { id: 'upcoming', label: 'Upcoming', count: events.filter(e => e.status === 'upcoming').length },
    { id: 'ongoing', label: 'Ongoing', count: events.filter(e => e.status === 'ongoing').length },
    { id: 'past', label: 'Past', count: events.filter(e => e.status === 'past').length }
  ];

  const [activeTab, setActiveTab] = useState('upcoming');

  const filteredEvents = events.filter(event => {
    const matchesSearch = event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         event.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || event.category === selectedCategory;
    const matchesTab = event.status === activeTab;
    return matchesSearch && matchesCategory && matchesTab;
  });

  const isJoined = (eventId) => {
    // In a real app, this would check if user joined the event
    return false;
  };

  const handleJoinEvent = (eventId) => {
    joinEvent(eventId);
  };

  return (
    <ResponsiveLayout title="Community Events" showHeader={false}>
      <div className="flex flex-col h-full pb-20">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="px-6 py-4 bg-white border-b border-gray-100"
        >
          <h1 className="text-2xl font-bold text-gray-800 mb-4">Community Events</h1>
          
          {/* Tabs */}
          <div className="flex gap-2 mb-4">
            {tabs.map((tab) => (
              <motion.button
                key={tab.id}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium transition-colors ${
                  activeTab === tab.id
                    ? 'bg-eco-green-600 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {tab.label}
                {tab.count > 0 && (
                  <span className="ml-1 px-1.5 py-0.5 bg-white/20 rounded-full text-xs">
                    {tab.count}
                  </span>
                )}
              </motion.button>
            ))}
          </div>

          {/* Search Bar */}
          <div className="relative mb-4">
            <Search size={20} className="absolute left-3 top-3 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search events..."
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
                <Calendar size={12} />
                {category}
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Featured Banner */}
        {activeTab === 'upcoming' && events.filter(e => e.status === 'upcoming').length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.1 }}
            className="px-6 py-4"
          >
            <div className="relative rounded-xl overflow-hidden">
              <img 
                src={events.find(e => e.status === 'upcoming')?.image} 
                alt="Featured Event"
                className="w-full h-32 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-4">
                <div className="text-white">
                  <div className="flex items-center gap-2 mb-1">
                    <Star size={16} className="text-yellow-400" />
                    <span className="text-xs font-medium">Featured Event</span>
                  </div>
                  <h3 className="font-bold text-lg">
                    {events.find(e => e.status === 'upcoming')?.title}
                  </h3>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Events List */}
        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
          {filteredEvents.map((event, index) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
            >
              <EventCard
                event={event}
                onJoin={handleJoinEvent}
                joined={isJoined(event.id)}
              />
            </motion.div>
          ))}

          {filteredEvents.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-8"
            >
              <Calendar size={48} className="text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500">No events found</p>
              <p className="text-sm text-gray-400 mt-2">Check back later for new events!</p>
            </motion.div>
          )}
        </div>

        {/* Events Stats Bar */}
        <motion.div
          initial={{ y: 100 }}
          animate={{ y: 0 }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          className="px-6 py-3 bg-white border-t border-gray-100"
        >
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1 text-eco-green-600">
                <Calendar size={16} />
                <span className="font-medium">{filteredEvents.length} Events</span>
              </div>
              <div className="flex items-center gap-1 text-blue-600">
                <Users size={16} />
                <span className="font-medium">
                  {filteredEvents.reduce((sum, e) => sum + e.participants, 0)} Participants
                </span>
              </div>
            </div>
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => alert('Create your own event feature coming soon!')}
              className="px-3 py-1 bg-eco-green-600 text-white rounded-lg text-xs font-medium"
            >
              + Create Event
            </motion.button>
          </div>
        </motion.div>

        <BottomNav activeTab="community" />
      </div>
    </ResponsiveLayout>
  );
};

export default Events;
