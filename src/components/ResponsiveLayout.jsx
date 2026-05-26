import React from 'react';
import { motion } from 'framer-motion';

const ResponsiveLayout = ({ children, title, showHeader = true }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-eco-green-50 to-eco-blue-50">
      {showHeader && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-white shadow-sm border-b border-gray-200"
        >
          <div className="max-w-6xl mx-auto px-4 py-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h1 className="text-2xl sm:text-3xl font-bold text-eco-green-700">ECOBUD</h1>
              <p className="text-gray-600 text-sm sm:text-base">{title}</p>
            </div>
          </div>
        </motion.div>
      )}
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="max-w-6xl mx-auto w-full"
      >
        <div className="px-4 py-6 sm:px-6 lg:px-8">
          {children}
        </div>
      </motion.div>
    </div>
  );
};

export default ResponsiveLayout;
