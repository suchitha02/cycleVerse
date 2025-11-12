import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Heart, Eye, Calendar, Tag, Trophy, Loader2, User, LogOut } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useBuilds, useLikeBuild } from '@/hooks/useApi';
import { useAuth } from '@/contexts/AuthContext';
import AuthModal from '@/components/AuthModal';
import { Build } from '@/lib/api';

const Builds = () => {
  const [filter, setFilter] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'latest' | 'popular'>('latest');
  const [page, setPage] = useState(1);
  const [showAuthModal, setShowAuthModal] = useState(false);
  
  const { user, isAuthenticated, logout } = useAuth();
  const { data: buildsData, isLoading, error } = useBuilds({
    page,
    limit: 12,
    category: filter === 'all' ? undefined : filter,
    sort: sortBy,
  });
  
  const { mutate: likeBuild, isPending: isLiking } = useLikeBuild();

  const handleLike = (buildId: string) => {
    if (!isAuthenticated) {
      setShowAuthModal(true);
      return;
    }
    likeBuild(buildId);
  };

  const builds = buildsData?.builds || [];
  const uniqueTags = Array.from(new Set(builds.flatMap(build => build.tags)));

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-mesh flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4" />
          <p className="text-muted-foreground">Loading builds...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-mesh flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-500 mb-4">Failed to load builds</p>
          <Button onClick={() => window.location.reload()}>Try Again</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-mesh">
      <header className="border-b border-border/50 backdrop-blur-xl bg-background/50">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold tracking-tight">Community Builds</h1>
              <p className="text-sm text-muted-foreground">Discover amazing bike builds from the community</p>
            </div>
            <div className="flex gap-2">
              <Link to="/">
                <Button className="bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-600 hover:to-purple-700 text-white border-0">
                  <Trophy className="mr-2 h-4 w-4" />
                  Arena
                </Button>
              </Link>
              {isAuthenticated ? (
                <>
                  <Button className="bg-gradient-primary hover:opacity-90 transition-opacity shadow-glow">
                    Upload Build
                  </Button>
                  <Button 
                    variant="outline" 
                    className="bg-card/30 backdrop-blur-xl border-border/50"
                  >
                    <User className="mr-2 h-4 w-4" />
                    {user?.username}
                  </Button>
                  <Button 
                    variant="outline" 
                    onClick={logout}
                    className="bg-card/30 backdrop-blur-xl border-border/50"
                  >
                    <LogOut className="h-4 w-4" />
                  </Button>
                </>
              ) : (
                <Button 
                  onClick={() => setShowAuthModal(true)}
                  className="bg-gradient-primary hover:opacity-90 transition-opacity shadow-glow"
                >
                  Sign In
                </Button>
              )}
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-6 py-8">
        {/* Filters and Sorting */}
        <div className="mb-8 flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
          <div className="flex flex-wrap gap-2">
            <Button
              variant={filter === 'all' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setFilter('all')}
              className={filter === 'all' ? 'bg-gradient-primary' : 'bg-card/30 backdrop-blur-xl border-border/50'}
            >
              All
            </Button>
            {uniqueTags.map(tag => (
              <Button
                key={tag}
                variant={filter === tag ? 'default' : 'outline'}
                size="sm"
                onClick={() => setFilter(tag)}
                className={filter === tag ? 'bg-gradient-primary' : 'bg-card/30 backdrop-blur-xl border-border/50'}
              >
                {tag.charAt(0).toUpperCase() + tag.slice(1)}
              </Button>
            ))}
          </div>
          
          <div className="flex gap-2">
            <Button
              variant={sortBy === 'latest' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setSortBy('latest')}
              className={sortBy === 'latest' ? 'bg-gradient-primary' : 'bg-card/30 backdrop-blur-xl border-border/50'}
            >
              Latest
            </Button>
            <Button
              variant={sortBy === 'popular' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setSortBy('popular')}
              className={sortBy === 'popular' ? 'bg-gradient-primary' : 'bg-card/30 backdrop-blur-xl border-border/50'}
            >
              Popular
            </Button>
          </div>
        </div>

        {/* Builds Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {builds.map((build, index) => (
            <motion.div
              key={build._id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-card/30 backdrop-blur-xl border border-border/50 rounded-xl overflow-hidden hover:border-border transition-smooth group"
            >
              {/* Build Image */}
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

              {/* Build Info */}
              <div className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="font-semibold text-lg mb-1 group-hover:text-primary transition-colors">
                      {build.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">by Builder</p>
                  </div>
                  <button
                    onClick={() => handleLike(build._id)}
                    disabled={isLiking}
                    className="flex items-center gap-1 px-3 py-1 rounded-full bg-red-500/10 hover:bg-red-500/20 transition-colors group/like disabled:opacity-50"
                  >
                    <Heart className="w-4 h-4 text-red-500 transition-all group-hover/like:fill-red-500" />
                    <span className="text-sm font-medium text-red-500">{build.likes}</span>
                  </button>
                </div>

                <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                  {build.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-1 mb-4">
                  {build.tags.slice(0, 3).map(tag => (
                    <span
                      key={tag}
                      className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-primary/10 text-primary text-xs"
                    >
                      <Tag className="w-3 h-3" />
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Components Preview */}
                <div className="space-y-2 mb-4">
                  <div className="text-xs text-muted-foreground">
                    <span className="font-medium">Frame:</span> {build.components.frame.name}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    <span className="font-medium">Wheels:</span> {build.components.wheels.name}
                  </div>
                </div>

                {/* Date */}
                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                  <Calendar className="w-3 h-3" />
                  <span>{new Date(build.createdAt).toLocaleDateString()}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Pagination */}
        {buildsData?.pagination && buildsData.pagination.pages > 1 && (
          <div className="flex justify-center items-center gap-4 mt-12">
            <Button 
              variant="outline" 
              onClick={() => setPage(p => Math.max(1, p - 1))}
              disabled={!buildsData.pagination.hasPrev}
              className="bg-card/30 backdrop-blur-xl border-border/50 hover:bg-card/50"
            >
              Previous
            </Button>
            <span className="text-sm text-muted-foreground">
              Page {buildsData.pagination.current} of {buildsData.pagination.pages}
            </span>
            <Button 
              variant="outline" 
              onClick={() => setPage(p => p + 1)}
              disabled={!buildsData.pagination.hasNext}
              className="bg-card/30 backdrop-blur-xl border-border/50 hover:bg-card/50"
            >
              Next
            </Button>
          </div>
        )}
      </main>

      {/* Auth Modal */}
      <AuthModal 
        isOpen={showAuthModal} 
        onClose={() => setShowAuthModal(false)} 
      />
    </div>
  );
};

export default Builds;