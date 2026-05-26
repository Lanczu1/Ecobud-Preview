import React from 'react';
import { motion } from 'framer-motion';
import { Bot, User } from 'lucide-react';

const ChatBubble = ({ message, isUser = false, timestamp }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={`flex gap-3 mb-4 ${isUser ? 'justify-end' : 'justify-start'}`}
    >
      {!isUser && (
        <div className="w-8 h-8 bg-eco-green-100 rounded-full flex items-center justify-center flex-shrink-0">
          <Bot size={16} className="text-eco-green-600" />
        </div>
      )}
      
      <div className={`max-w-[70%] ${isUser ? 'order-first' : ''}`}>
        <div
          className={`px-4 py-2 rounded-2xl ${
            isUser
              ? 'bg-eco-green-600 text-white rounded-br-sm'
              : 'bg-gray-100 text-gray-800 rounded-bl-sm'
          }`}
        >
          <p className="text-sm whitespace-pre-line">{message}</p>
        </div>
        <span className="text-xs text-gray-500 mt-1 block">
          {timestamp}
        </span>
      </div>
      
      {isUser && (
        <div className="w-8 h-8 bg-eco-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
          <User size={16} className="text-eco-blue-600" />
        </div>
      )}
    </motion.div>
  );
};

export default ChatBubble;
