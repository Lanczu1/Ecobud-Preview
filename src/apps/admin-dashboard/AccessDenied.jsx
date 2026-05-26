import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ShieldX, ArrowLeft, Lock } from 'lucide-react';

const AccessDenied = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-orange-50 flex items-center justify-center p-8">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="max-w-md w-full text-center"
      >
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6"
        >
          <ShieldX size={40} className="text-red-600" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-3xl font-bold text-gray-800 mb-4"
        >
          Access Denied
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-gray-600 mb-8"
        >
          You don't have permission to access the admin dashboard. Please contact your administrator if you think this is a mistake.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="space-y-4"
        >
          <motion.button
            whileTap={{ scale: 0.98 }}
            onClick={() => navigate('/')}
            className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-eco-green-600 text-white rounded-lg font-medium hover:bg-eco-green-700 transition-colors"
          >
            <ArrowLeft size={20} />
            Back to App
          </motion.button>

          <div className="flex items-center justify-center gap-2 text-sm text-gray-500">
            <Lock size={16} />
            <span>Admin access required</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="mt-8 p-4 bg-white rounded-lg border border-gray-200"
        >
          <p className="text-xs text-gray-500 mb-2">Admin Login Credentials:</p>
          <p className="text-sm font-mono text-gray-700">Email: admin@ecobud.com</p>
          <p className="text-sm font-mono text-gray-700">Password: Any password</p>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default AccessDenied;
