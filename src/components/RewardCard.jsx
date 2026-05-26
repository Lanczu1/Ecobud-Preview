import React from 'react';
import { motion } from 'framer-motion';
import { Coins, Store } from 'lucide-react';
import EcoCard from './EcoCard';

const RewardCard = ({ reward, onRedeem, userCoins = 0 }) => {
  const canAfford = userCoins >= reward.cost;
  const isAvailable = reward.available;

  return (
    <EcoCard className="overflow-hidden">
      <div className="relative">
        <img 
          src={reward.image} 
          alt={reward.title}
          className="w-full h-32 object-cover rounded-t-xl"
        />
        {!isAvailable && (
          <div className="absolute inset-0 bg-black bg-opacity-50 rounded-t-xl flex items-center justify-center">
            <span className="text-white font-medium">Unavailable</span>
          </div>
        )}
      </div>
      
      <div className="space-y-3">
        <div>
          <h3 className="font-semibold text-gray-800 line-clamp-1">{reward.title}</h3>
          <p className="text-sm text-gray-600 line-clamp-2 mt-1">{reward.description}</p>
        </div>
        
        <div className="flex items-center gap-2">
          <span className="px-2 py-1 bg-eco-green-50 text-eco-green-700 rounded-full text-xs font-medium">
            {reward.category}
          </span>
        </div>
        
        <div className="text-xs text-gray-500">
          Partner: {reward.partner}
        </div>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1">
            <Coins size={16} className={canAfford ? 'text-eco-green-600' : 'text-gray-400'} />
            <span className={`font-bold ${canAfford ? 'text-eco-green-600' : 'text-gray-400'}`}>
              {reward.cost}
            </span>
          </div>
          
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => onRedeem?.(reward.id)}
            disabled={!canAfford || !isAvailable}
            className={`btn-small-mobile font-medium transition-colors ${
              !canAfford || !isAvailable
                ? 'bg-gray-100 text-gray-500 cursor-not-allowed'
                : 'btn-primary-mobile'
            }`}
          >
            {isAvailable ? (canAfford ? 'Redeem' : 'Insufficient') : 'Unavailable'}
          </motion.button>
        </div>
      </div>
    </EcoCard>
  );
};

export default RewardCard;
