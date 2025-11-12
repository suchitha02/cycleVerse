import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link, useParams } from 'react-router-dom';
import { 
  User, 
  MapPin, 
  Calendar, 
  Trophy, 
  Heart, 
  Eye, 
  Settings, 
  Loader2,
  ArrowLeft 
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useUserProfile, useUserBuilds, useCurrentUser } from '@/hooks/useApi';
import { useAuth } from '@/contexts/AuthContext';

const Profile = () => {
  const { userId } = useParams<{ userId: string }>();
  const { user: currentUser, isAuthenticated } = useAuth();
  const [activeTab, setActiveTab] = useState<'builds' | 'stats' | 'badges'>('builds');
  
  const { data: profileData, isLoading: profileLoading, error: profileError } = useUserProfile(userId!);
  const { data: buildsData, isLoading: buildsLoading } = useUserBuilds(userId!, {
    page: 1,
    limit: 12,
  });

  const isOwnProfile = isAuthenticated && currentUser?.id === userId;

  if (profileLoading) {
    return (
      <div className="min-h-screen bg-gradient-mesh flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4" />
          <p className="text-muted-foreground">Loading profile...</p>
        </div>
      </div>
    );
  }

  if (profileError || !profileData) {
    return (
      <div className="min-h-screen bg-gradient-mesh flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-500 mb-4">Profile not found</p>
          <Link to="/builds">
            <Button>Back to Builds</Button>
          </Link>
        </div>
      </div>
    );
  }

  const { user, recentBuilds } = profileData;

  return (
    <div className="min-h-screen bg-gradient-mesh">
      {/* Header */}
      <header className="border-b border-border/50 backdrop-blur-xl bg-background/50">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <Link to="/builds" className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
              <ArrowLeft className="h-4 w-4" />
              Back to Builds
            </Link>
            {isOwnProfile && (
              <Button variant="outline" className="bg-card/30 backdrop-blur-xl border-border/50">
                <Settings className="mr-2 h-4 w-4" />
                Edit Profile
              </Button>
            )}
          </div>
        </div>
      </header>

      <main className="container mx-auto px-6 py-8">
        {/* Profile Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <Card className="bg-card/30 backdrop-blur-xl border-border/50">
            <CardContent className="p-8">
              <div className="flex flex-col md:flex-row gap-6 items-start">
                {/* Avatar */}
                <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center text-4xl">
                  {user.avatar}
                </div>
                
                {/* User Info */}
                <div className="flex-1">
                  <h1 className="text-3xl font-bold mb-2">{user.username}</h1>
                  <div className="flex flex-wrap gap-4 text-muted-foreground mb-4">
                    <div className="flex items-center gap-1">
                      <MapPin className="h-4 w-4" />
                      <span>{user.region}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      <span>Joined {new Date(user.joinedAt).toLocaleDateString()}</span>
                    </div>
                  </div>
                  {user.bio && (
                    <p className="text-muted-foreground mb-4">{user.bio}</p>
                  )}
                  
                  {/* Stats */}
                  <div className="flex flex-wrap gap-6">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-primary">{user.stats.buildsCount}</div>
                      <div className="text-sm text-muted-foreground">Builds</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-red-500">{user.stats.totalLikes}</div>
                      <div className="text-sm text-muted-foreground">Total Likes</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-yellow-500">{user.badgeCount}</div>
                      <div className="text-sm text-muted-foreground">Badges</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-green-500">{user.stats.challengesWon}</div>
                      <div className="text-sm text-muted-foreground">Challenges Won</div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Tabs */}
        <div className="mb-6">
          <div className="flex gap-2">
            {(['builds', 'badges', 'stats'] as const).map((tab) => (
              <Button
                key={tab}
                variant={activeTab === tab ? 'default' : 'outline'}
                onClick={() => setActiveTab(tab)}
                className={activeTab === tab ? 'bg-gradient-primary' : 'bg-card/30 backdrop-blur-xl border-border/50'}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </Button>
            ))}
          </div>
        </div>

        {/* Tab Content */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
        >
          {activeTab === 'builds' && (
            <div>
              <h2 className="text-2xl font-bold mb-6">Recent Builds</h2>
              {buildsLoading ? (
                <div className="text-center py-8">
                  <Loader2 className="h-6 w-6 animate-spin mx-auto mb-2" />
                  <p className="text-muted-foreground">Loading builds...</p>
                </div>
              ) : recentBuilds && recentBuilds.length > 0 ? (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {recentBuilds.map((build, index) => (
                    <motion.div
                      key={build._id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="bg-card/30 backdrop-blur-xl border border-border/50 rounded-xl overflow-hidden hover:border-border transition-smooth group"
                    >
                      <div className="aspect-[4/3] bg-muted/20 relative overflow-hidden">
                        <img 
                          src={build.imageUrl} 
                          alt={build.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <div className="absolute top-4 right-4">
                          <div className="flex items-center gap-1 bg-black/50 backdrop-blur-sm rounded-full px-2 py-1 text-xs text-white">
                            <Eye className="w-3 h-3" />
                            <span>{build.views}</span>
                          </div>
                        </div>
                      </div>
                      <div className="p-4">
                        <h3 className="font-semibold mb-2 group-hover:text-primary transition-colors">
                          {build.title}
                        </h3>
                        <div className="flex items-center justify-between text-sm text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <Heart className="w-3 h-3 text-red-500" />
                            <span>{build.likes}</span>
                          </div>
                          <span>{new Date(build.createdAt).toLocaleDateString()}</span>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <p className="text-muted-foreground">No builds yet</p>
                </div>
              )}
            </div>
          )}

          {activeTab === 'badges' && (
            <div>
              <h2 className="text-2xl font-bold mb-6">Earned Badges</h2>
              {user.badges && user.badges.length > 0 ? (
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {user.badges.map((userBadge, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <Card className="bg-card/30 backdrop-blur-xl border-border/50 hover:border-border transition-smooth">
                        <CardContent className="p-4 text-center">
                          <div className="text-3xl mb-2">🏆</div>
                          <h3 className="font-semibold mb-1">Badge Earned</h3>
                          <p className="text-xs text-muted-foreground">
                            {new Date(userBadge.earnedAt).toLocaleDateString()}
                          </p>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <Trophy className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                  <p className="text-muted-foreground">No badges earned yet</p>
                </div>
              )}
            </div>
          )}

          {activeTab === 'stats' && (
            <div>
              <h2 className="text-2xl font-bold mb-6">Statistics</h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <Card className="bg-card/30 backdrop-blur-xl border-border/50">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">Total Builds</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-primary">{user.stats.buildsCount}</div>
                  </CardContent>
                </Card>
                
                <Card className="bg-card/30 backdrop-blur-xl border-border/50">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">Total Likes</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-red-500">{user.stats.totalLikes}</div>
                  </CardContent>
                </Card>
                
                <Card className="bg-card/30 backdrop-blur-xl border-border/50">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">Challenges Won</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-green-500">{user.stats.challengesWon}</div>
                  </CardContent>
                </Card>
                
                <Card className="bg-card/30 backdrop-blur-xl border-border/50">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">Challenges Participated</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-blue-500">{user.stats.challengesParticipated}</div>
                  </CardContent>
                </Card>
              </div>
            </div>
          )}
        </motion.div>
      </main>
    </div>
  );
};

export default Profile;