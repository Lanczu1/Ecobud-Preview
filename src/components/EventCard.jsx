import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, MapPin, Users, Clock } from 'lucide-react';
import EcoCard from './EcoCard';

const EventCard = ({ event, onJoin, joined = false }) => {
  const getStatusColor = (status) => {
    switch (status) {
      case 'upcoming': return 'text-blue-600 bg-blue-50';
      case 'ongoing': return 'text-eco-green-600 bg-eco-green-50';
      case 'past': return 'text-gray-600 bg-gray-50';
      case 'joined': return 'text-purple-600 bg-purple-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  const isFull = event.participants >= event.maxParticipants;
  const canJoin = event.status === 'upcoming' && !isFull && !joined;

  return (
    <EcoCard className="overflow-hidden">
      <div className="relative">
        <img 
          src={event.image} 
          alt={event.title}
          className="w-full h-32 object-cover rounded-t-xl"
        />
        <div className="absolute top-2 right-2">
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(event.status)}`}>
            {event.status}
          </span>
        </div>
      </div>
      
      <div className="space-y-3">
        <div>
          <h3 className="font-semibold text-gray-800 line-clamp-1">{event.title}</h3>
          <p className="text-sm text-gray-600 line-clamp-2 mt-1">{event.description}</p>
        </div>
        
        <div className="space-y-2 text-sm text-gray-600">
          <div className="flex items-center gap-2">
            <Calendar size={14} />
            <span>{event.date}</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock size={14} />
            <span>{event.time}</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin size={14} />
            <span className="line-clamp-1">{event.location}</span>
          </div>
        </div>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1 text-sm text-gray-600">
            <Users size={14} />
            <span>{event.participants}/{event.maxParticipants}</span>
          </div>
          
          <span className="px-2 py-1 bg-gray-100 text-gray-600 rounded-full text-xs">
            {event.category}
          </span>
        </div>
        
        <div className="text-xs text-gray-500">
          Organizer: {event.organizer}
        </div>
        
        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={() => onJoin?.(event.id)}
          disabled={!canJoin}
          className={`w-full btn-small-mobile font-medium transition-colors ${
            joined 
              ? 'bg-purple-100 text-purple-600'
              : isFull
              ? 'bg-gray-100 text-gray-500 cursor-not-allowed'
              : canJoin
              ? 'btn-primary-mobile'
              : 'bg-gray-100 text-gray-500 cursor-not-allowed'
          }`}
        >
          {joined ? 'Joined' : isFull ? 'Full' : event.status === 'past' ? 'Ended' : 'Join Event'}
        </motion.button>
      </div>
    </EcoCard>
  );
};

export default EventCard;
