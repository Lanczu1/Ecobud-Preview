export const mockUsers = [
  {
    id: 1,
    name: "Sarah Chen",
    email: "sarah.chen@example.com",
    avatar: "https://images.unsplash.com/photo-1494790108755-2616b332c3cd?w=150&h=150&fit=crop&crop=face",
    ecoCoins: 1250,
    streak: 7,
    level: "Eco Warrior",
    joinedChallenges: [1, 3, 5],
    completedChallenges: [1, 3],
    rank: 12
  },
  {
    id: 2,
    name: "Mike Johnson",
    email: "mike.j@example.com",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
    ecoCoins: 980,
    streak: 14,
    level: "Green Champion",
    joinedChallenges: [2, 4, 6],
    completedChallenges: [2, 4, 6],
    rank: 8
  },
  {
    id: 3,
    name: "Emma Wilson",
    email: "emma.w@example.com",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
    ecoCoins: 2100,
    streak: 21,
    level: "Earth Guardian",
    joinedChallenges: [1, 2, 3, 4, 5],
    completedChallenges: [1, 2, 3, 4],
    rank: 3
  }
];

export const mockChallenges = [
  {
    id: 1,
    title: "Plastic-Free Week",
    description: "Go one week without using single-use plastics",
    category: "Waste Reduction",
    difficulty: "Medium",
    duration: "7 days",
    participants: 234,
    reward: 150,
    image: "https://images.unsplash.com/photo-1615461066159-fea0960485d5?w=300&h=200&fit=crop",
    status: "active",
    progress: 60,
    deadline: "2024-06-01"
  },
  {
    id: 2,
    title: "Bike to Work",
    description: "Use bicycle for commute instead of car for 5 days",
    category: "Transportation",
    difficulty: "Easy",
    duration: "5 days",
    participants: 456,
    reward: 100,
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300&h=200&fit=crop",
    status: "active",
    progress: 40,
    deadline: "2024-05-28"
  },
  {
    id: 3,
    title: "Meatless Monday",
    description: "Go vegetarian every Monday for a month",
    category: "Food",
    difficulty: "Easy",
    duration: "30 days",
    participants: 789,
    reward: 200,
    image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=300&h=200&fit=crop",
    status: "completed",
    progress: 100,
    deadline: "2024-05-20"
  },
  {
    id: 4,
    title: "Energy Saver",
    description: "Reduce electricity consumption by 20% this month",
    category: "Energy",
    difficulty: "Hard",
    duration: "30 days",
    participants: 123,
    reward: 300,
    image: "https://images.unsplash.com/photo-1518709594023-6eab9bab07b6?w=300&h=200&fit=crop",
    status: "active",
    progress: 25,
    deadline: "2024-06-15"
  }
];

export const mockLearningModules = [
  {
    id: 1,
    title: "Introduction to Recycling",
    description: "Learn the basics of waste segregation and recycling",
    category: "Waste Management",
    duration: "15 min",
    difficulty: "Beginner",
    progress: 75,
    thumbnail: "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=300&h=200&fit=crop",
    lessons: 5,
    completedLessons: 4
  },
  {
    id: 2,
    title: "Composting at Home",
    description: "Master the art of composting organic waste",
    category: "Waste Management",
    duration: "20 min",
    difficulty: "Intermediate",
    progress: 30,
    thumbnail: "https://images.unsplash.com/photo-1615461066159-fea0960485d5?w=300&h=200&fit=crop",
    lessons: 8,
    completedLessons: 2
  },
  {
    id: 3,
    title: "Sustainable Fashion",
    description: "Understanding the environmental impact of clothing",
    category: "Lifestyle",
    duration: "25 min",
    difficulty: "Beginner",
    progress: 0,
    thumbnail: "https://images.unsplash.com/photo-1445205170230-053b83016050?w=300&h=200&fit=crop",
    lessons: 6,
    completedLessons: 0
  },
  {
    id: 4,
    title: "Renewable Energy Basics",
    description: "Explore solar, wind, and other renewable energy sources",
    category: "Energy",
    duration: "30 min",
    difficulty: "Advanced",
    progress: 50,
    thumbnail: "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=300&h=200&fit=crop",
    lessons: 10,
    completedLessons: 5
  }
];

export const mockRewards = [
  {
    id: 1,
    title: "Coffee Shop Voucher",
    description: "$10 voucher for eco-friendly coffee shop",
    category: "Food & Beverage",
    cost: 500,
    image: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=200&h=200&fit=crop",
    available: true,
    partner: "Green Beans Cafe"
  },
  {
    id: 2,
    title: "Reusable Water Bottle",
    description: "Stainless steel insulated water bottle",
    category: "Merchandise",
    cost: 800,
    image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=200&h=200&fit=crop",
    available: true,
    partner: "EcoGear"
  },
  {
    id: 3,
    title: "Public Transport Pass",
    description: "One month unlimited bus pass",
    category: "Transportation",
    cost: 1200,
    image: "https://images.unsplash.com/photo-1570730869069-426170cb3778?w=200&h=200&fit=crop",
    available: false,
    partner: "City Transit"
  },
  {
    id: 4,
    title: "Plant a Tree",
    description: "Contribute to reforestation project",
    category: "Environmental",
    cost: 300,
    image: "https://images.unsplash.com/photo-1542406565-3d4b5d8a8c5c?w=200&h=200&fit=crop",
    available: true,
    partner: "Green Earth Foundation"
  }
];

export const mockSwapGoods = [
  {
    id: 1,
    title: "Vintage Book Collection",
    description: "Set of 5 classic novels in good condition",
    category: "Books",
    condition: "Good",
    owner: "Alice Brown",
    ownerAvatar: "https://images.unsplash.com/photo-1494790108755-2616b332c3cd?w=150&h=150&fit=crop&crop=face",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=200&fit=crop",
    location: "Downtown",
    postedDate: "2024-05-20"
  },
  {
    id: 2,
    title: "Indoor Plants",
    description: "3 healthy houseplants with pots",
    category: "Plants",
    condition: "Excellent",
    owner: "Bob Green",
    ownerAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
    image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=300&h=200&fit=crop",
    location: "Westside",
    postedDate: "2024-05-22"
  },
  {
    id: 3,
    title: "Yoga Mat",
    description: "Eco-friendly yoga mat, barely used",
    category: "Sports",
    condition: "Like New",
    owner: "Carol White",
    ownerAvatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
    image: "https://images.unsplash.com/photo-1545205597-3d9d02c29597?w=300&h=200&fit=crop",
    location: "Eastside",
    postedDate: "2024-05-21"
  },
  {
    id: 4,
    title: "Kitchen Tools Set",
    description: "Bamboo kitchen utensils set",
    category: "Kitchen",
    condition: "Good",
    owner: "David Lee",
    ownerAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
    image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=300&h=200&fit=crop",
    location: "Northside",
    postedDate: "2024-05-19"
  }
];

export const mockEvents = [
  {
    id: 1,
    title: "Community Beach Cleanup",
    description: "Join us for a morning of beach cleaning and environmental awareness",
    date: "2024-06-01",
    time: "9:00 AM - 12:00 PM",
    location: "Sunset Beach",
    category: "Cleanup",
    participants: 45,
    maxParticipants: 100,
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=250&fit=crop",
    organizer: "Ocean Conservation Society",
    status: "upcoming"
  },
  {
    id: 2,
    title: "Sustainable Living Workshop",
    description: "Learn practical tips for reducing your environmental footprint",
    date: "2024-05-28",
    time: "2:00 PM - 5:00 PM",
    location: "Community Center",
    category: "Workshop",
    participants: 28,
    maxParticipants: 50,
    image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400&h=250&fit=crop",
    organizer: "Green Living Initiative",
    status: "ongoing"
  },
  {
    id: 3,
    title: "Tree Planting Drive",
    description: "Help us plant 100 trees in the local park",
    date: "2024-05-15",
    time: "8:00 AM - 11:00 AM",
    location: "Central Park",
    category: "Planting",
    participants: 67,
    maxParticipants: 75,
    image: "https://images.unsplash.com/photo-1542406565-3d4b5d8a8c5c?w=400&h=250&fit=crop",
    organizer: "Urban Forest Project",
    status: "past"
  },
  {
    id: 4,
    title: "Eco-Market Fair",
    description: "Sustainable products and eco-friendly businesses showcase",
    date: "2024-06-10",
    time: "10:00 AM - 6:00 PM",
    location: "City Square",
    category: "Market",
    participants: 120,
    maxParticipants: 200,
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=250&fit=crop",
    organizer: "Local Business Association",
    status: "upcoming"
  }
];

export const mockLeaderboard = [
  { rank: 1, name: "Alex Thompson", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face", points: 3250, level: "Earth Guardian" },
  { rank: 2, name: "Sophie Martin", avatar: "https://images.unsplash.com/photo-1494790108755-2616b332c3cd?w=150&h=150&fit=crop&crop=face", points: 2890, level: "Earth Guardian" },
  { rank: 3, name: "Emma Wilson", avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face", points: 2100, level: "Earth Guardian" },
  { rank: 4, name: "James Chen", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face", points: 1950, level: "Green Champion" },
  { rank: 5, name: "Lisa Anderson", avatar: "https://images.unsplash.com/photo-1494790108755-2616b332c3cd?w=150&h=150&fit=crop&crop=face", points: 1820, level: "Green Champion" },
  { rank: 6, name: "Ryan Park", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face", points: 1650, level: "Green Champion" },
  { rank: 7, name: "Maya Patel", avatar: "https://images.unsplash.com/photo-1494790108755-2616b332c3cd?w=150&h=150&fit=crop&crop=face", points: 1420, level: "Eco Warrior" },
  { rank: 8, name: "Mike Johnson", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face", points: 980, level: "Eco Warrior" },
  { rank: 9, name: "Nina Rodriguez", avatar: "https://images.unsplash.com/photo-1494790108755-2616b332c3cd?w=150&h=150&fit=crop&crop=face", points: 890, level: "Eco Warrior" },
  { rank: 10, name: "Tom Wilson", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face", points: 750, level: "Eco Warrior" },
  { rank: 11, name: "Julia Kim", avatar: "https://images.unsplash.com/photo-1494790108755-2616b332c3cd?w=150&h=150&fit=crop&crop=face", points: 680, level: "Eco Warrior" },
  { rank: 12, name: "Sarah Chen", avatar: "https://images.unsplash.com/photo-1494790108755-2616b332c3cd?w=150&h=150&fit=crop&crop=face", points: 1250, level: "Eco Warrior" }
];

export const mockVendors = [
  {
    id: 1,
    name: "Green Beans Cafe",
    email: "contact@greenbeans.com",
    category: "Food & Beverage",
    status: "pending",
    applicationDate: "2024-05-20",
    description: "Eco-friendly coffee shop serving organic, fair-trade coffee"
  },
  {
    id: 2,
    name: "EcoGear Store",
    email: "info@ecogear.com",
    category: "Merchandise",
    status: "approved",
    applicationDate: "2024-05-15",
    description: "Sustainable and eco-friendly products for everyday living"
  },
  {
    id: 3,
    name: "City Transit",
    email: "partners@citytransit.gov",
    category: "Transportation",
    status: "pending",
    applicationDate: "2024-05-22",
    description: "Public transportation system promoting green commuting"
  }
];

export const mockChatMessages = [
  { id: 1, sender: "bot", message: "Hello! I'm EcoBot, your environmental assistant. How can I help you today?", timestamp: "10:00 AM" },
  { id: 2, sender: "user", message: "How do I start recycling properly?", timestamp: "10:01 AM" },
  { id: 3, sender: "bot", message: "Great question! Start by separating your waste into categories: paper, plastic, glass, and organic. Check your local recycling guidelines for specific rules. Would you like me to show you a quick guide?", timestamp: "10:01 AM" },
  { id: 4, sender: "user", message: "Yes, please!", timestamp: "10:02 AM" },
  { id: 5, sender: "bot", message: "Here's a quick recycling guide:\n\n📄 Paper: Newspapers, magazines, cardboard\n🥤 Plastic: Bottles, containers (check recycling numbers)\n🍶 Glass: Jars, bottles (remove lids)\n🌱 Organic: Food scraps, yard waste\n\nRemember to clean containers before recycling!", timestamp: "10:02 AM" }
];

export const quickReplies = [
  "How to segregate waste?",
  "Earn Eco-Coins?",
  "Find events",
  "Join challenges",
  "Redeem rewards",
  "Learn more"
];
