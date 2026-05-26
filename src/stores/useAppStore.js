import { create } from 'zustand';
import { mockUsers, mockChallenges, mockLearningModules, mockRewards, mockSwapGoods, mockEvents, mockLeaderboard, mockVendors, mockChatMessages } from '../data/mockData';

export const useAppStore = create((set, get) => ({
  // User state
  currentUser: mockUsers[0],
  isAuthenticated: false,
  isAdmin: false,
  
  // Data
  users: mockUsers,
  challenges: mockChallenges,
  learningModules: mockLearningModules,
  rewards: mockRewards,
  swapGoods: mockSwapGoods,
  events: mockEvents,
  leaderboard: mockLeaderboard,
  vendors: mockVendors,
  chatMessages: mockChatMessages,
  
  // UI state
  activeTab: 'home',
  selectedCategory: 'all',
  notifications: [],
  toast: null,
  
  // Actions
  login: (email) => {
    if (email === 'admin@ecobud.com') {
      set({ isAuthenticated: true, isAdmin: true, currentUser: { name: 'Admin', email: 'admin@ecobud.com' } });
      return true;
    } else if (email) {
      set({ isAuthenticated: true, isAdmin: false, currentUser: mockUsers[0] });
      return true;
    }
    return false;
  },
  
  logout: () => {
    set({ isAuthenticated: false, isAdmin: false, currentUser: null });
  },
  
  joinChallenge: (challengeId) => {
    const { challenges, currentUser } = get();
    const challenge = challenges.find(c => c.id === challengeId);
    if (challenge && currentUser) {
      const updatedChallenges = challenges.map(c => 
        c.id === challengeId 
          ? { ...c, participants: c.participants + 1, status: 'joined' }
          : c
      );
      const updatedUser = {
        ...currentUser,
        joinedChallenges: [...currentUser.joinedChallenges, challengeId]
      };
      set({ 
        challenges: updatedChallenges,
        currentUser: updatedUser,
        toast: { message: 'Challenge joined successfully!', type: 'success' }
      });
    }
  },
  
  completeChallenge: (challengeId) => {
    const { challenges, currentUser } = get();
    const challenge = challenges.find(c => c.id === challengeId);
    if (challenge && currentUser) {
      const updatedChallenges = challenges.map(c => 
        c.id === challengeId 
          ? { ...c, status: 'completed', progress: 100 }
          : c
      );
      const updatedUser = {
        ...currentUser,
        completedChallenges: [...currentUser.completedChallenges, challengeId],
        ecoCoins: currentUser.ecoCoins + challenge.reward
      };
      set({ 
        challenges: updatedChallenges,
        currentUser: updatedUser,
        toast: { message: `Challenge completed! Earned ${challenge.reward} Eco-Coins`, type: 'success' }
      });
    }
  },
  
  joinEvent: (eventId) => {
    const { events, currentUser } = get();
    const event = events.find(e => e.id === eventId);
    if (event && currentUser) {
      const updatedEvents = events.map(e => 
        e.id === eventId 
          ? { ...e, participants: e.participants + 1, status: 'joined' }
          : e
      );
      set({ 
        events: updatedEvents,
        toast: { message: 'Event joined successfully!', type: 'success' }
      });
    }
  },
  
  redeemReward: (rewardId) => {
    const { rewards, currentUser } = get();
    const reward = rewards.find(r => r.id === rewardId);
    if (reward && currentUser && currentUser.ecoCoins >= reward.cost) {
      const updatedRewards = rewards.map(r => 
        r.id === rewardId 
          ? { ...r, available: false }
          : r
      );
      const updatedUser = {
        ...currentUser,
        ecoCoins: currentUser.ecoCoins - reward.cost
      };
      set({ 
        rewards: updatedRewards,
        currentUser: updatedUser,
        toast: { message: 'Reward redeemed successfully!', type: 'success' }
      });
    } else {
      set({ toast: { message: 'Insufficient Eco-Coins!', type: 'error' } });
    }
  },
  
  swapItem: (itemId) => {
    set({ toast: { message: 'Swap request sent! You will be contacted soon.', type: 'success' } });
  },
  
  sendChatMessage: (message) => {
    const { chatMessages } = get();
    const userMessage = {
      id: chatMessages.length + 1,
      sender: 'user',
      message,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    
    // Simulate bot response
    setTimeout(() => {
      const botResponses = [
        "That's a great question! Let me help you with that.",
        "I understand your concern. Here's what I recommend...",
        "Thank you for asking! Here's some useful information...",
        "Great to see you're interested in sustainability!"
      ];
      const botMessage = {
        id: chatMessages.length + 2,
        sender: 'bot',
        message: botResponses[Math.floor(Math.random() * botResponses.length)],
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      set(state => ({
        chatMessages: [...state.chatMessages, userMessage, botMessage]
      }));
    }, 1000);
    
    set(state => ({
      chatMessages: [...state.chatMessages, userMessage]
    }));
  },
  
  approveVendor: (vendorId) => {
    const { vendors } = get();
    const updatedVendors = vendors.map(v => 
      v.id === vendorId 
        ? { ...v, status: 'approved' }
        : v
    );
    set({ 
      vendors: updatedVendors,
      toast: { message: 'Vendor approved successfully!', type: 'success' }
    });
  },
  
  rejectVendor: (vendorId) => {
    const { vendors } = get();
    const updatedVendors = vendors.map(v => 
      v.id === vendorId 
        ? { ...v, status: 'rejected' }
        : v
    );
    set({ 
      vendors: updatedVendors,
      toast: { message: 'Vendor application rejected!', type: 'info' }
    });
  },
  
  setActiveTab: (tab) => set({ activeTab: tab }),
  
  clearToast: () => set({ toast: null }),
  
  updateLearningProgress: (moduleId, progress) => {
    const { learningModules } = get();
    const updatedModules = learningModules.map(m => 
      m.id === moduleId 
        ? { ...m, progress }
        : m
    );
    set({ learningModules: updatedModules });
  }
}));
