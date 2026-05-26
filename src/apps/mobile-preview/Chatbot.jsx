import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Send, Bot, Mic, ArrowLeft } from 'lucide-react';
import ResponsiveLayout from '../../components/ResponsiveLayout';
import BottomNav from '../../components/BottomNav';
import ChatBubble from '../../components/ChatBubble';
import { useAppStore } from '../../stores/useAppStore';
import { quickReplies } from '../../data/mockData';

const Chatbot = () => {
  const navigate = useNavigate();
  const { chatMessages, sendChatMessage } = useAppStore();
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [chatMessages]);

  const handleSendMessage = () => {
    if (inputMessage.trim()) {
      sendChatMessage(inputMessage);
      setInputMessage('');
      setIsTyping(true);
      setTimeout(() => setIsTyping(false), 1000);
    }
  };

  const handleQuickReply = (reply) => {
    sendChatMessage(reply);
    setIsTyping(true);
    setTimeout(() => setIsTyping(false), 1000);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <ResponsiveLayout title="EcoBot Assistant" showHeader={false}>
      <div className="flex flex-col h-full">
        {/* Chat Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="px-6 py-4 bg-white border-b border-gray-100"
        >
          <div className="flex items-center gap-3">
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => navigate('/home')}
              className="p-2 hover:bg-gray-100 rounded-lg"
            >
              <ArrowLeft size={20} className="text-gray-600" />
            </motion.button>
            <div className="flex items-center gap-3 flex-1">
              <div className="w-10 h-10 bg-eco-green-100 rounded-full flex items-center justify-center">
                <Bot size={20} className="text-eco-green-600" />
              </div>
              <div>
                <h2 className="font-semibold text-gray-800">EcoBot</h2>
                <p className="text-xs text-gray-500">Your environmental assistant</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Chat Messages */}
        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
          {chatMessages.map((message) => (
            <ChatBubble
              key={message.id}
              message={message.message}
              isUser={message.sender === 'user'}
              timestamp={message.timestamp}
            />
          ))}

          {isTyping && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex gap-3 mb-4"
            >
              <div className="w-8 h-8 bg-eco-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                <Bot size={16} className="text-eco-green-600" />
              </div>
              <div className="bg-gray-100 rounded-2xl rounded-bl-sm px-4 py-2">
                <div className="flex gap-1">
                  <motion.div
                    animate={{ y: [0, -5, 0] }}
                    transition={{ duration: 0.6, repeat: Infinity, delay: 0 }}
                    className="w-2 h-2 bg-gray-400 rounded-full"
                  />
                  <motion.div
                    animate={{ y: [0, -5, 0] }}
                    transition={{ duration: 0.6, repeat: Infinity, delay: 0.2 }}
                    className="w-2 h-2 bg-gray-400 rounded-full"
                  />
                  <motion.div
                    animate={{ y: [0, -5, 0] }}
                    transition={{ duration: 0.6, repeat: Infinity, delay: 0.4 }}
                    className="w-2 h-2 bg-gray-400 rounded-full"
                  />
                </div>
              </div>
            </motion.div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Quick Replies */}
        <motion.div
          initial={{ y: 100 }}
          animate={{ y: 0 }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          className="px-6 py-3 bg-white border-t border-gray-100"
        >
          <div className="flex gap-2 overflow-x-auto scrollbar-hide mb-3">
            {quickReplies.map((reply, index) => (
              <motion.button
                key={reply}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.2, delay: index * 0.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleQuickReply(reply)}
                className="btn-small-mobile bg-eco-green-50 text-eco-green-700 rounded-full whitespace-nowrap hover:bg-eco-green-100 transition-colors"
              >
                {reply}
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Input Area */}
        <motion.div
          initial={{ y: 100 }}
          animate={{ y: 0 }}
          transition={{ type: 'spring', stiffness: 300, damping: 30, delay: 0.1 }}
          className="px-6 py-4 bg-white border-t border-gray-100"
        >
          <div className="flex items-center gap-2">
            <motion.button
              whileTap={{ scale: 0.9 }}
              className="p-2 text-gray-400 hover:text-gray-600"
            >
              <Mic size={20} />
            </motion.button>
            
            <div className="flex-1 relative">
              <input
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Ask me anything about sustainability..."
                className="w-full px-4 py-2 pr-10 border border-gray-300 rounded-full focus:ring-2 focus:ring-eco-green-500 focus:border-eco-green-500 outline-none"
              />
            </div>
            
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={handleSendMessage}
              disabled={!inputMessage.trim()}
              className={`touch-target rounded-full transition-colors ${
                inputMessage.trim()
                  ? 'bg-eco-green-600 text-white hover:bg-eco-green-700'
                  : 'bg-gray-100 text-gray-400 cursor-not-allowed'
              }`}
            >
              <Send size={20} />
            </motion.button>
          </div>
        </motion.div>

        <BottomNav activeTab="profile" />
      </div>
    </ResponsiveLayout>
  );
};

export default Chatbot;
