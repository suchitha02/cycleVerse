import React, { useState, useEffect } from 'react';
import './CycleNexusArena.css';

interface Challenge {
  id: string;
  title: string;
  description: string;
  difficulty: 'Easy' | 'Medium' | 'Hard' | 'Expert';
  participants: number;
  timeLimit: string;
  reward: number;
  category: string;
  status: 'active' | 'upcoming' | 'completed';
}

interface Leaderboard {
  rank: number;
  username: string;
  score: number;
  completedChallenges: number;
  avatar: string;
}

const CycleNexusArena: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'challenges' | 'leaderboard' | 'tournaments'>('challenges');
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('all');
  const [challenges, setChallenges] = useState<Challenge[]>([]);
  const [leaderboard, setLeaderboard] = useState<Leaderboard[]>([]);

  useEffect(() => {
    // Mock data - replace with actual API calls
    setChallenges([
      {
        id: '1',
        title: 'Speed Demon Challenge',
        description: 'Build the fastest bike possible with aerodynamic components',
        difficulty: 'Hard',
        participants: 156,
        timeLimit: '2 days',
        reward: 500,
        category: 'Speed',
        status: 'active'
      },
      {
        id: '2',
        title: 'Mountain Conqueror',
        description: 'Design a bike capable of handling extreme terrain',
        difficulty: 'Expert',
        participants: 89,
        timeLimit: '5 days',
        reward: 1000,
        category: 'Endurance',
        status: 'active'
      },
      {
        id: '3',
        title: 'Budget Builder',
        description: 'Create the best bike under $500 budget constraint',
        difficulty: 'Medium',
        participants: 234,
        timeLimit: '1 day',
        reward: 250,
        category: 'Economy',
        status: 'active'
      }
    ]);

    setLeaderboard([
      { rank: 1, username: 'CycleKing', score: 2450, completedChallenges: 15, avatar: '/avatars/placeholder.svg' },
      { rank: 2, username: 'BikeBuilder99', score: 2380, completedChallenges: 12, avatar: '/avatars/placeholder.svg' },
      { rank: 3, username: 'SpeedDemon', score: 2290, completedChallenges: 14, avatar: '/avatars/placeholder.svg' },
      { rank: 4, username: 'MountainRider', score: 2150, completedChallenges: 11, avatar: '/avatars/placeholder.svg' },
      { rank: 5, username: 'UrbanCyclist', score: 2050, completedChallenges: 10, avatar: '/avatars/placeholder.svg' }
    ]);
  }, []);



  const filteredChallenges = selectedDifficulty === 'all' 
    ? challenges 
    : challenges.filter(c => c.difficulty.toLowerCase() === selectedDifficulty);

  return (
    <div className="min-h-screen bg-gradient-mesh">
      <header className="border-b border-border/50 backdrop-blur-xl bg-background/50">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold tracking-tight">Cycle Nexus Arena</h1>
              <p className="text-sm text-muted-foreground">Compete in challenges and climb the leaderboard</p>
            </div>
            <div className="flex gap-2">
              <button 
                className="px-4 py-2 rounded-lg bg-primary hover:bg-primary/90 transition-colors text-sm font-medium text-white"
                onClick={() => window.open("http://localhost:8080", "_blank")}
              >
                🏠 Home
              </button>
              <button className="px-4 py-2 rounded-lg bg-secondary hover:bg-secondary/80 transition-colors text-sm font-medium">
                My Stats
              </button>
              <button className="px-4 py-2 rounded-lg bg-gradient-primary hover:opacity-90 transition-opacity text-sm font-medium shadow-glow">
                Join Challenge
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-6 py-8">
        {/* Navigation Tabs */}
        <div className="flex justify-center mb-8">
          <div className="flex bg-card/30 backdrop-blur-xl border border-border/50 rounded-xl p-1">
            {['challenges', 'leaderboard', 'tournaments'].map((tab) => (
              <button
                key={tab}
                className={`px-6 py-3 rounded-lg text-sm font-medium transition-smooth ${
                  activeTab === tab 
                    ? 'bg-gradient-primary text-white shadow-glow' 
                    : 'text-muted-foreground hover:text-foreground hover:bg-secondary/50'
                }`}
                onClick={() => setActiveTab(tab as any)}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {activeTab === 'challenges' && (
          <div className="space-y-8">
            {/* Filters */}
            <div className="p-6 rounded-xl bg-card/30 backdrop-blur-xl border border-border/50">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-semibold mb-2">Active Challenges</h2>
                  <p className="text-sm text-muted-foreground">Choose your difficulty and start competing</p>
                </div>
                <div className="flex items-center gap-3">
                  <label className="text-sm font-medium text-muted-foreground">Filter by:</label>
                  <select 
                    value={selectedDifficulty} 
                    onChange={(e) => setSelectedDifficulty(e.target.value)}
                    className="px-4 py-2 rounded-lg bg-input border border-border text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                  >
                    <option value="all">All Difficulties</option>
                    <option value="easy">Easy</option>
                    <option value="medium">Medium</option>
                    <option value="hard">Hard</option>
                    <option value="expert">Expert</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Challenges Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredChallenges.map((challenge) => (
                <div
                  key={challenge.id}
                  className="p-6 rounded-xl bg-card/30 backdrop-blur-xl border border-border/50 hover:border-border transition-smooth group"
                >
                  <div className="flex items-start justify-between mb-4">
                    <h3 className="text-lg font-semibold group-hover:text-primary transition-colors">{challenge.title}</h3>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      challenge.difficulty === 'Easy' ? 'bg-green-500/20 text-green-400' :
                      challenge.difficulty === 'Medium' ? 'bg-yellow-500/20 text-yellow-400' :
                      challenge.difficulty === 'Hard' ? 'bg-orange-500/20 text-orange-400' :
                      'bg-red-500/20 text-red-400'
                    }`}>
                      {challenge.difficulty}
                    </span>
                  </div>
                  
                  <p className="text-muted-foreground text-sm mb-6 leading-relaxed">{challenge.description}</p>
                  
                  <div className="space-y-3 mb-6">
                    <div className="flex items-center gap-3 text-sm text-muted-foreground">
                      <span className="text-lg">👥</span>
                      <span>{challenge.participants} participants</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm text-muted-foreground">
                      <span className="text-lg">⏰</span>
                      <span>{challenge.timeLimit} left</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm text-muted-foreground">
                      <span className="text-lg">⭐</span>
                      <span>{challenge.reward} points reward</span>
                    </div>
                  </div>
                  
                  <button className="w-full py-3 rounded-lg bg-gradient-primary hover:opacity-90 transition-opacity font-semibold shadow-glow">
                    <span className="mr-2">⚡</span>
                    Join Challenge
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'leaderboard' && (
          <div className="space-y-8">
            {/* Leaderboard Header */}
            <div className="text-center p-8 rounded-xl bg-card/30 backdrop-blur-xl border border-border/50">
              <div className="w-16 h-16 rounded-lg bg-primary/10 mx-auto mb-4 flex items-center justify-center text-3xl">
                🏆
              </div>
              <h2 className="text-3xl font-bold mb-2 bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
                Global Leaderboard
              </h2>
              <p className="text-muted-foreground">Top builders in the Cycle Nexus Arena</p>
            </div>
            
            {/* Leaderboard List */}
            <div className="space-y-4">
              {leaderboard.map((entry, index) => (
                <div
                  key={entry.rank}
                  className={`p-6 rounded-xl backdrop-blur-xl border transition-smooth hover:border-border ${
                    entry.rank <= 3 
                      ? 'bg-gradient-to-r from-yellow-500/10 to-orange-500/10 border-yellow-500/30' 
                      : 'bg-card/30 border-border/50'
                  }`}
                >
                  <div className="flex items-center gap-6">
                    {/* Rank Badge */}
                    <div className="flex items-center justify-center w-16 h-16">
                      {entry.rank <= 3 ? (
                        <span className={`text-4xl ${
                          entry.rank === 1 ? 'filter-none' :
                          entry.rank === 2 ? 'grayscale brightness-125' :
                          'hue-rotate-30 saturate-75'
                        }`}>🏆</span>
                      ) : (
                        <span className="text-2xl font-bold text-muted-foreground">#{entry.rank}</span>
                      )}
                    </div>
                    
                    {/* User Info */}
                    <div className="flex items-center gap-4 flex-1">
                      <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-border">
                        <img src={entry.avatar} alt={entry.username} className="w-full h-full object-cover" />
                      </div>
                      <div>
                        <h4 className="text-lg font-semibold">{entry.username}</h4>
                        <p className="text-sm text-muted-foreground">{entry.completedChallenges} challenges completed</p>
                      </div>
                    </div>
                    
                    {/* Score */}
                    <div className="text-right">
                      <div className="text-2xl font-bold text-yellow-400">{entry.score.toLocaleString()}</div>
                      <div className="text-sm text-muted-foreground">points</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'tournaments' && (
          <div className="space-y-8">
            {/* Tournament Header */}
            <div className="text-center p-8 rounded-xl bg-card/30 backdrop-blur-xl border border-border/50">
              <div className="w-16 h-16 rounded-lg bg-primary/10 mx-auto mb-4 flex items-center justify-center text-3xl">
                🎯
              </div>
              <h2 className="text-3xl font-bold mb-2 bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
                Upcoming Tournaments
              </h2>
              <p className="text-muted-foreground">Major competitions with bigger rewards</p>
            </div>
            
            {/* Featured Tournament */}
            <div className="relative p-8 rounded-xl backdrop-blur-xl border border-border/50 overflow-hidden bg-gradient-to-r from-red-500/10 to-orange-500/10">
              <div className="relative z-10">
                <div className="inline-block px-4 py-2 rounded-full text-sm font-bold bg-gradient-to-r from-yellow-400 to-orange-500 text-black mb-6">
                  🌟 Featured Tournament
                </div>
                
                <h3 className="text-3xl font-bold mb-4">CycleVerse Championship 2024</h3>
                <p className="text-muted-foreground text-lg mb-8 max-w-2xl">
                  The ultimate bike building competition with a $10,000 prize pool. Show off your skills and compete against the best builders worldwide.
                </p>
                
                <div className="grid md:grid-cols-3 gap-6 mb-8">
                  <div className="flex items-center gap-3 p-4 rounded-lg bg-card/30 backdrop-blur-xl border border-border/50">
                    <span className="text-2xl">🎯</span>
                    <div>
                      <div className="text-sm text-muted-foreground">Registration</div>
                      <div className="font-semibold">Dec 1-15</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-4 rounded-lg bg-card/30 backdrop-blur-xl border border-border/50">
                    <span className="text-2xl">⏰</span>
                    <div>
                      <div className="text-sm text-muted-foreground">Competition</div>
                      <div className="font-semibold">Dec 16-30</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-4 rounded-lg bg-card/30 backdrop-blur-xl border border-border/50">
                    <span className="text-2xl">🏆</span>
                    <div>
                      <div className="text-sm text-muted-foreground">Prize Pool</div>
                      <div className="font-semibold">$10,000</div>
                    </div>
                  </div>
                </div>
                
                <button className="px-8 py-4 rounded-lg bg-gradient-to-r from-red-500 to-orange-600 hover:from-red-600 hover:to-orange-700 font-semibold text-lg transition-smooth shadow-glow">
                  Register Now
                </button>
              </div>
            </div>

            {/* Additional Tournament Cards */}
            <div className="grid md:grid-cols-2 gap-6">
              <div className="p-6 rounded-xl bg-card/30 backdrop-blur-xl border border-border/50">
                <h4 className="text-xl font-semibold mb-2">Speed Challenge Series</h4>
                <p className="text-muted-foreground mb-4">Monthly speed-focused competitions</p>
                <div className="text-sm text-muted-foreground space-y-1">
                  <div>🏁 Next Event: Jan 15, 2025</div>
                  <div>💰 Prize: $2,500</div>
                </div>
              </div>
              
              <div className="p-6 rounded-xl bg-card/30 backdrop-blur-xl border border-border/50">
                <h4 className="text-xl font-semibold mb-2">Innovation Cup</h4>
                <p className="text-muted-foreground mb-4">Showcase your most creative designs</p>
                <div className="text-sm text-muted-foreground space-y-1">
                  <div>🎨 Next Event: Feb 1, 2025</div>
                  <div>💰 Prize: $5,000</div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default CycleNexusArena;