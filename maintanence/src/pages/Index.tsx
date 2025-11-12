import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Store, Grid3x3, Filter, Home } from "lucide-react";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center">
                <Store className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-primary">CycleVerse</h1>
                <p className="text-xs text-muted-foreground">Advanced Bike Marketplace</p>
              </div>
            </div>
            <Button 
              variant="secondary" 
              size="sm" 
              className="gap-2"
              onClick={() => window.open("http://localhost:8085", "_blank")}
            >
              <Home className="w-4 h-4" />
              Home
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-6 py-16 animate-fade-in">
        <div className="text-center max-w-4xl mx-auto mb-12">
          <h2 className="text-5xl md:text-6xl font-black text-foreground mb-4 leading-tight">
            Bicycle <span className="text-primary">MarketPlace</span>
          </h2>
          <p className="text-xl text-muted-foreground font-medium">
            The best place to Buy, Sell, and Explore amazing bikes!
          </p>
        </div>

        {/* Search Bar */}
        <div className="max-w-3xl mx-auto mb-16">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              placeholder="Search for bikes, brands, sellers..."
              className="pl-12 pr-4 py-6 text-lg bg-card border-border focus:border-primary"
            />
          </div>
          <div className="flex flex-wrap gap-3 justify-center mt-6">
            <Link to="/filter">
              <Button variant="secondary" size="lg" className="gap-2">
                <Filter className="w-4 h-4" />
                Filter Search
              </Button>
            </Link>
            <Link to="/sell">
              <Button size="lg" className="gap-2 bg-gradient-primary hover:opacity-90">
                <Store className="w-4 h-4" />
                Sell a Bike
              </Button>
            </Link>
            <Link to="/browse">
              <Button size="lg" className="gap-2 bg-gradient-primary hover:opacity-90">
                <Grid3x3 className="w-4 h-4" />
                See All Bikes
              </Button>
            </Link>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          <Link to="/sell" className="group">
            <div className="bg-card border border-border rounded-2xl p-8 text-center hover:border-primary hover:shadow-glow transition-all duration-300">
              <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                <Store className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-2">Sell a Bike</h3>
              <p className="text-muted-foreground mb-4">List your bicycle in minutes</p>
              <Button variant="secondary" className="w-full">Start Selling</Button>
            </div>
          </Link>

          <Link to="/browse" className="group">
            <div className="bg-card border border-border rounded-2xl p-8 text-center hover:border-primary hover:shadow-glow transition-all duration-300">
              <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                <Grid3x3 className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-2">All Bicycles</h3>
              <p className="text-muted-foreground mb-4">Browse our complete collection</p>
              <Button variant="secondary" className="w-full">Browse Grid</Button>
            </div>
          </Link>

          <Link to="/filter" className="group">
            <div className="bg-card border border-border rounded-2xl p-8 text-center hover:border-primary hover:shadow-glow transition-all duration-300">
              <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                <Filter className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-2">Search & Filter</h3>
              <p className="text-muted-foreground mb-4">Find your perfect ride</p>
              <Button variant="secondary" className="w-full">Apply Filters</Button>
            </div>
          </Link>
        </div>

        {/* Featured Bikes */}
        <div className="text-center mb-8">
          <h3 className="text-2xl font-bold text-primary mb-2">Top Bikes on Marketplace</h3>
          <p className="text-muted-foreground">Handpicked selections from our premium collection</p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { id: 1, name: "Silver Mountain Pro", image: "/bike-silver.png", price: 40000 },
            { id: 2, name: "Hero Urban Rider", image: "/hero-bike.png", price: 45000 },
            { id: 3, name: "White Specs Elite", image: "/white-bike-specs.png", price: 50000 }
          ].map((bike) => (
            <div key={bike.id} className="relative bg-card border border-border rounded-xl overflow-hidden hover:border-primary hover:shadow-glow transition-all duration-300 animate-fade-in group">
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={bike.image} 
                  alt={bike.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <h4 className="text-xl font-bold mb-2">{bike.name}</h4>
                  <p className="text-gray-200 text-sm mb-4">High-performance components</p>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-white">₹{bike.price.toLocaleString()}</span>
                    <Link to={`/product/${bike.id}`}>
                      <Button size="sm" className="bg-primary hover:bg-primary/90 text-white">
                        View Details
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Index;
