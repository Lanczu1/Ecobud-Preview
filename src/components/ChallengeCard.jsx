import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Users, Clock, Coins } from 'lucide-react';
import EcoCard from './EcoCard';

const ChallengeCard = ({ challenge, onJoin, joined = false }) => {
  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'text-eco-green-600 bg-eco-green-50';
      case 'completed': return 'text-blue-600 bg-blue-50';
      case 'joined': return 'text-purple-600 bg-purple-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'Easy': return 'text-green-600';
      case 'Medium': return 'text-yellow-600';
      case 'Hard': return 'text-red-600';
      default: return 'text-gray-600';
    }
  };

  return (
    <EcoCard className="overflow-hidden">
      <div className="relative">
        <img 
          src={challenge.image} 
          alt={challenge.title}
          className="w-full h-32 object-cover rounded-t-xl"
        />
        <div className="absolute top-2 right-2">
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(challenge.status)}`}>
            {challenge.status}
          </span>
        </div>
      </div>
      
      <div className="space-y-3">
        <div>
          <h3 className="font-semibold text-gray-800 line-clamp-1">{challenge.title}</h3>
          <p className="text-sm text-gray-600 line-clamp-2 mt-1">{challenge.description}</p>
        </div>
        
        <div className="flex items-center justify-between text-sm">
          <span className={`font-medium ${getDifficultyColor(challenge.difficulty)}`}>
            {challenge.difficulty}
          </span>
          <div className="flex items-center gap-1 text-gray-500">
            <Clock size={14} />
            <span>{challenge.duration}</span>
          </div>
        </div>
        
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center gap-1 text-gray-500">
            <Users size={14} />
            <span>{challenge.participants} joined</span>
          </div>
          <div className="flex items-center gap-1 text-eco-green-600">
            <Coins size={14} />
            <span className="font-medium">{challenge.reward}</span>
          </div>
        </div>
        
        {challenge.progress !== undefined && (
          <div className="space-y-1">
            <div className="flex justify-between text-xs text-gray-500">
              <span>Progress</span>
              <span>{challenge.progress}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${challenge.progress}%` }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="bg-eco-green-500 h-2 rounded-full"
              />
            </div>
          </div>
        )}
        
        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={() => onJoin?.(challenge.id)}
          disabled={joined}
          className={`w-full btn-mobile font-medium transition-colors ${
            joined 
              ? 'bg-gray-100 text-gray-500 cursor-not-allowed'
              : 'btn-primary-mobile'
          }`}
        >
          {joined ? 'Joined' : 'Join Challenge'}
        </motion.button>
      </div>
    </EcoCard>
  );
};

export default ChallengeCard;
