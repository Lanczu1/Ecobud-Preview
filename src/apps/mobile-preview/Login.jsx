import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Leaf, Mail, Lock, Eye, EyeOff } from 'lucide-react';
import ResponsiveLayout from '../../components/ResponsiveLayout';
import { useAppStore } from '../../stores/useAppStore';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLogin, setIsLogin] = useState(true);
  const navigate = useNavigate();
  const { login, toast } = useAppStore();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (login(email)) {
      // Redirect admin to admin dashboard, regular users to home
      if (email === 'admin@ecobud.com') {
        navigate('/admin');
      } else {
        navigate('/home');
      }
    } else {
      // Show error (you could add a toast notification here)
    }
  };

  const handleGuestAccess = () => {
    login('guest@example.com');
    navigate('/home');
  };

  return (
    <ResponsiveLayout title="Go Green, Earn Rewards">
      <div className="flex flex-col justify-center min-h-[calc(100vh-200px)] max-w-md mx-auto w-full pb-20">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-8"
        >
          <div className="w-20 h-20 bg-eco-green-600 rounded-3xl flex items-center justify-center mx-auto mb-4">
            <Leaf size={40} className="text-white" />
          </div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">ECOBUD</h1>
          <p className="text-gray-600">Go Green, Earn Rewards</p>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          onSubmit={handleSubmit}
          className="space-y-4"
        >
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">Email</label>
            <div className="relative">
              <Mail size={20} className="absolute left-3 top-3 text-gray-400" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-eco-green-500 focus:border-eco-green-500 outline-none transition-colors"
                placeholder="Enter your email"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">Password</label>
            <div className="relative">
              <Lock size={20} className="absolute left-3 top-3 text-gray-400" />
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-12 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-eco-green-500 focus:border-eco-green-500 outline-none transition-colors"
                placeholder="Enter your password"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-3 text-gray-400 hover:text-gray-600"
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>

          <div className="text-right">
            <button
              type="button"
              className="text-sm text-eco-green-600 hover:text-eco-green-700 font-medium"
            >
              Forgot Password?
            </button>
          </div>

          <motion.button
            whileTap={{ scale: 0.98 }}
            type="submit"
            className="w-full btn-mobile btn-primary-mobile"
          >
            {isLogin ? 'Login' : 'Sign Up'}
          </motion.button>

          <motion.button
            whileTap={{ scale: 0.98 }}
            type="button"
            onClick={handleGuestAccess}
            className="w-full btn-mobile btn-secondary-mobile"
          >
            Continue as Guest
          </motion.button>
        </motion.form>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-6 text-center"
        >
          <p className="text-gray-600">
            {isLogin ? "Don't have an account? " : "Already have an account? "}
            <button
              onClick={() => setIsLogin(!isLogin)}
              className="text-eco-green-600 hover:text-eco-green-700 font-medium"
            >
              {isLogin ? 'Sign Up' : 'Login'}
            </button>
          </p>
        </motion.div>

        <div className="flex-1" />

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-center text-xs text-gray-500"
        >
          <p>By continuing, you agree to our</p>
          <div className="flex justify-center gap-2 mt-1">
            <button className="text-eco-green-600 hover:text-eco-green-700">Terms of Service</button>
            <span>&</span>
            <button className="text-eco-green-600 hover:text-eco-green-700">Privacy Policy</button>
          </div>
        </motion.div>
      </div>
    </ResponsiveLayout>
  );
};

export default Login;
