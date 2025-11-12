export interface Challenge {
  id: string;
  name: string;
  theme: string;
  rules: string;
  deadline?: string;
  winner?: string;
  reward: string;
  status: 'upcoming' | 'past';
  participants?: number;
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  requirement: string;
  requiredValue: number;
  earned: boolean;
}

export interface UserBuild {
  id: string;
  userId: string;
  username: string;
  title: string;
  description: string;
  imageUrl: string;
  likes: number;
  likedBy: string[];
  createdAt: string;
  tags: string[];
  components: {
    frame: string;
    wheels: string;
    drivetrain: string;
    brakes: string;
  };
}

export interface LeaderboardEntry {
  rank: number;
  username: string;
  totalLikes: number;
  buildsCount: number;
  badges: number;
  region: string;
  avatar?: string;
}

export const upcomingChallenges: Challenge[] = [
  {
    id: '1',
    name: 'Electric Dreams Build',
    theme: 'E-Bike Innovation',
    rules: 'Create an electric bike concept with unique battery placement and motor integration',
    deadline: 'March 15, 2025',
    reward: '500 Points + Featured Builder Badge',
    status: 'upcoming',
    participants: 127,
  },
  {
    id: '2',
    name: 'Retro Racer Revival',
    theme: 'Vintage Aesthetics',
    rules: 'Design a modern bike inspired by classic racing cycles from the 60s-80s',
    deadline: 'March 22, 2025',
    reward: '300 Points + Vintage Enthusiast Badge',
    status: 'upcoming',
    participants: 89,
  },
  {
    id: '3',
    name: 'Urban Commuter Challenge',
    theme: 'City Mobility',
    rules: 'Build the ultimate city commuter bike with smart storage solutions',
    deadline: 'April 5, 2025',
    reward: '400 Points + Urban Pioneer Badge',
    status: 'upcoming',
    participants: 156,
  },
  {
    id: '4',
    name: 'Mountain Master',
    theme: 'Off-Road Excellence',
    rules: 'Design an extreme terrain mountain bike with innovative suspension',
    deadline: 'April 12, 2025',
    reward: '600 Points + Trail Blazer Badge',
    status: 'upcoming',
    participants: 203,
  },
];

export const pastContests: Challenge[] = [
  {
    id: '5',
    name: 'Speed Demon Sprint',
    theme: 'Aerodynamics',
    rules: 'Create the most aerodynamic road bike design',
    winner: 'VeloKnight',
    reward: '1000 Points + Speed Demon Badge',
    status: 'past',
    participants: 342,
  },
  {
    id: '6',
    name: 'Cargo Hauler Showdown',
    theme: 'Utility Bikes',
    rules: 'Design a cargo bike that balances capacity with maneuverability',
    winner: 'BikeBuilder2077',
    reward: '800 Points + Cargo Master Badge',
    status: 'past',
    participants: 198,
  },
  {
    id: '7',
    name: 'Folding Future',
    theme: 'Compact Design',
    rules: 'Create an innovative folding bike mechanism',
    winner: 'CycleInnovator',
    reward: '700 Points + Design Genius Badge',
    status: 'past',
    participants: 275,
  },
  {
    id: '8',
    name: 'Custom Paint Masterpiece',
    theme: 'Artistic Expression',
    rules: 'Design the most creative custom paint job',
    winner: 'ArtisticRider',
    reward: '500 Points + Creative Cyclist Badge',
    status: 'past',
    participants: 421,
  },
];

export const badges: Badge[] = [
  {
    id: '1',
    name: 'First Build',
    description: 'Upload your first bike build',
    icon: '🚲',
    rarity: 'common',
    requirement: 'builds',
    requiredValue: 1,
    earned: true,
  },
  {
    id: '2',
    name: 'Popular Builder',
    description: 'Get 100 total likes across all builds',
    icon: '❤️',
    rarity: 'rare',
    requirement: 'likes',
    requiredValue: 100,
    earned: true,
  },
  {
    id: '3',
    name: 'Viral Creator',
    description: 'Get 500 total likes across all builds',
    icon: '🔥',
    rarity: 'epic',
    requirement: 'likes',
    requiredValue: 500,
    earned: false,
  },
  {
    id: '4',
    name: 'Build Master',
    description: 'Upload 10 different bike builds',
    icon: '🏆',
    rarity: 'epic',
    requirement: 'builds',
    requiredValue: 10,
    earned: false,
  },
  {
    id: '5',
    name: 'Community Favorite',
    description: 'Get 1000 total likes across all builds',
    icon: '⭐',
    rarity: 'legendary',
    requirement: 'likes',
    requiredValue: 1000,
    earned: false,
  },
  {
    id: '6',
    name: 'Prolific Creator',
    description: 'Upload 25 different bike builds',
    icon: '💎',
    rarity: 'legendary',
    requirement: 'builds',
    requiredValue: 25,
    earned: false,
  },
  {
    id: '7',
    name: 'Speed Specialist',
    description: 'Create 5 speed-focused builds',
    icon: '⚡',
    rarity: 'rare',
    requirement: 'speed_builds',
    requiredValue: 5,
    earned: false,
  },
  {
    id: '8',
    name: 'Mountain Explorer',
    description: 'Create 5 mountain bike builds',
    icon: '🏔️',
    rarity: 'rare',
    requirement: 'mountain_builds',
    requiredValue: 5,
    earned: false,
  },
];

export const leaderboardData: LeaderboardEntry[] = [
  {
    rank: 1,
    username: 'VeloKnight',
    totalLikes: 2450,
    buildsCount: 15,
    badges: 6,
    region: 'North America',
    avatar: '🏆',
  },
  {
    rank: 2,
    username: 'BikeBuilder2077',
    totalLikes: 2230,
    buildsCount: 12,
    badges: 5,
    region: 'Europe',
    avatar: '🚴',
  },
  {
    rank: 3,
    username: 'CycleInnovator',
    totalLikes: 1890,
    buildsCount: 18,
    badges: 4,
    region: 'Asia',
    avatar: '⚡',
  },
  {
    rank: 4,
    username: 'ArtisticRider',
    totalLikes: 1560,
    buildsCount: 8,
    badges: 3,
    region: 'North America',
    avatar: '🎨',
  },
  {
    rank: 5,
    username: 'SpeedChaser',
    totalLikes: 1420,
    buildsCount: 10,
    badges: 4,
    region: 'Europe',
    avatar: '🏃',
  },
];

// Sample builds data
export const sampleBuilds: UserBuild[] = [
  {
    id: '1',
    userId: 'user1',
    username: 'VeloKnight',
    title: 'Aerodynamic Speed Machine',
    description: 'Ultra-lightweight carbon frame with aerodynamic design for maximum speed',
    imageUrl: '/api/placeholder/400/300',
    likes: 342,
    likedBy: ['user2', 'user3', 'user4'],
    createdAt: '2024-10-15',
    tags: ['speed', 'carbon', 'aerodynamic'],
    components: {
      frame: 'Carbon Fiber Pro',
      wheels: 'Aero Disc 700c',
      drivetrain: 'Shimano Ultegra',
      brakes: 'Hydraulic Disc'
    }
  },
  {
    id: '2',
    userId: 'user2',
    username: 'BikeBuilder2077',
    title: 'Urban Commuter Deluxe',
    description: 'Perfect city bike with integrated lights and storage solutions',
    imageUrl: '/api/placeholder/400/300',
    likes: 287,
    likedBy: ['user1', 'user3', 'user5'],
    createdAt: '2024-10-12',
    tags: ['urban', 'commuter', 'practical'],
    components: {
      frame: 'Aluminum Urban',
      wheels: 'City Comfort 700c',
      drivetrain: 'Shimano Deore',
      brakes: 'V-Brake'
    }
  },
  {
    id: '3',
    userId: 'user3',
    username: 'CycleInnovator',
    title: 'Mountain Beast',
    description: 'Full suspension mountain bike built for extreme terrain',
    imageUrl: '/api/placeholder/400/300',
    likes: 456,
    likedBy: ['user1', 'user2', 'user4', 'user5'],
    createdAt: '2024-10-10',
    tags: ['mountain', 'suspension', 'extreme'],
    components: {
      frame: 'Full Suspension MTB',
      wheels: 'Knobby 29er',
      drivetrain: 'SRAM Eagle',
      brakes: 'Hydraulic Disc'
    }
  },
  {
    id: '4',
    userId: 'user4',
    username: 'ArtisticRider',
    title: 'Vintage Revival',
    description: 'Classic steel frame with modern components and custom paint',
    imageUrl: '/api/placeholder/400/300',
    likes: 198,
    likedBy: ['user1', 'user5'],
    createdAt: '2024-10-08',
    tags: ['vintage', 'steel', 'custom'],
    components: {
      frame: 'Steel Classic',
      wheels: 'Retro Style 700c',
      drivetrain: 'Vintage 7-speed',
      brakes: 'Caliper Brake'
    }
  },
  {
    id: '5',
    userId: 'user5',
    username: 'SpeedChaser',
    title: 'Electric Speedster',
    description: 'High-performance e-bike with sleek design and powerful motor',
    imageUrl: '/api/placeholder/400/300',
    likes: 523,
    likedBy: ['user1', 'user2', 'user3', 'user4'],
    createdAt: '2024-10-05',
    tags: ['electric', 'speed', 'modern'],
    components: {
      frame: 'Carbon E-bike',
      wheels: 'Performance 700c',
      drivetrain: 'Electric Motor + 11-speed',
      brakes: 'Hydraulic Disc'
    }
  },
];
