import React from 'react';
import { motion } from 'framer-motion';

const MobileFrame = ({ children, title }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-eco-green-50 to-eco-blue-50 p-8">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="text-center mb-8"
      >
        <h1 className="text-4xl font-bold text-eco-green-700 mb-2">ECOBUD</h1>
        <p className="text-gray-600">{title}</p>
      </motion.div>
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="mobile-frame"
      >
        <div className="mobile-content scrollbar-hide">
          {children}
        </div>
      </motion.div>
    </div>
  );
};

export default MobileFrame;
