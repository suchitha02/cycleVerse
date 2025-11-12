import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Heart, Users, Share2, Search } from "lucide-react";
import { toast } from "sonner";

interface Post {
  img: string;
  caption: string;
  rider: { name: string; pic: string };
  meta: string;
  liked: boolean;
  followed: boolean;
  location: string;
  type: string;
}

const Community = () => {
  const [gallery, setGallery] = useState<Post[]>([
    {
      img: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=700&q=60",
      caption: "Epic Mountain Ride in Manali",
      rider: { name: "Arjun Singh", pic: "https://randomuser.me/api/portraits/men/19.jpg" },
      meta: "Mountain · Delhi · 320 likes · 48 comments",
      liked: false,
      followed: false,
      location: "Delhi",
      type: "Mountain",
    },
    {
      img: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=700&q=60",
      caption: "Beach Tour with Cycling Buddies",
      rider: { name: "Sana Rathore", pic: "https://randomuser.me/api/portraits/women/44.jpg" },
      meta: "Beach · Chennai · 220 likes · 23 comments",
      liked: true,
      followed: true,
      location: "Chennai",
      type: "Beach",
    },
    {
      img: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=700&q=60",
      caption: "Bangalore Urban Sprint",
      rider: { name: "Priya Sinha", pic: "https://randomuser.me/api/portraits/women/12.jpg" },
      meta: "City · Bengaluru · 169 likes · 19 comments",
      liked: false,
      followed: true,
      location: "Bengaluru",
      type: "City",
    },
  ]);

  const [searchQuery, setSearchQuery] = useState("");

  const toggleLike = (index: number) => {
    setGallery((prev) =>
      prev.map((post, i) => (i === index ? { ...post, liked: !post.liked } : post))
    );
  };

  const toggleFollow = (index: number) => {
    setGallery((prev) =>
      prev.map((post, i) => (i === index ? { ...post, followed: !post.followed } : post))
    );
  };

  const sharePost = (caption: string) => {
    toast.success(`Share link copied for ${caption}`);
  };

  return (
    <div className="min-h-screen bg-background py-12 px-4">
      <h1 className="text-5xl font-bold text-center text-primary mb-8">
        Bicycle Community Gallery
      </h1>

      {/* Search and Filters */}
      <div className="max-w-7xl mx-auto mb-8 flex flex-wrap gap-4 items-center justify-center">
        <div className="relative flex-1 min-w-[300px] max-w-md">
          <Input
            type="search"
            placeholder="Search posts, riders or places..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="bg-secondary/50 pl-10"
          />
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
        </div>
        <Button>+ Add New User</Button>
      </div>

      {/* Gallery Grid */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {gallery.map((post, idx) => (
          <div key={idx} className="bg-card rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow">
            <img src={post.img} alt={post.caption} className="w-full h-48 object-cover" />
            
            <div className="p-6">
              {/* Rider Info */}
              <div className="flex items-center gap-3 mb-4">
                <img
                  src={post.rider.pic}
                  alt={post.rider.name}
                  className="w-10 h-10 rounded-full"
                />
                <span className="font-bold text-primary">{post.rider.name}</span>
              </div>

              {/* Caption and Meta */}
              <p className="text-foreground mb-2">{post.caption}</p>
              <p className="text-sm text-muted-foreground mb-4">{post.meta}</p>

              {/* Actions */}
              <div className="flex gap-4">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => toggleLike(idx)}
                  className="gap-2"
                >
                  <Heart
                    size={20}
                    className={post.liked ? "fill-red-500 text-red-500" : ""}
                  />
                  Like
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => toggleFollow(idx)}
                  className="gap-2"
                >
                  <Users
                    size={20}
                    className={post.followed ? "fill-green-500 text-green-500" : ""}
                  />
                  Follow
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => sharePost(post.caption)}
                  className="gap-2"
                >
                  <Share2 size={20} />
                  Share
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Community;
