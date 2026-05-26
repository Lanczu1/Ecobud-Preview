import React from 'react';
import { motion } from 'framer-motion';

const EcoCard = ({ children, className = '', hover = true, onClick }) => {
  return (
    <motion.div
      whileHover={hover ? { y: -5, boxShadow: '0 10px 30px rgba(0,0,0,0.15)' } : {}}
      whileTap={onClick ? { scale: 0.98 } : {}}
      onClick={onClick}
      className={`bg-white rounded-2xl shadow-lg p-4 border border-gray-100 ${className}`}
    >
      {children}
    </motion.div>
  );
};

export default EcoCard;
