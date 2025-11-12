import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Store, Search, Filter, Grid3x3, Tag } from "lucide-react";
import { useNavigate } from "react-router-dom";

const BikeMarketplace = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Header */}
      <div className="bg-gradient-to-r from-primary/30 via-accent/20 to-primary/30 border-b border-border">
        <div className="container mx-auto px-4 py-16 text-center">
          <div className="flex items-center justify-center gap-4 mb-4">
            <Store className="w-16 h-16 text-primary" />
            <h1 className="text-5xl font-black text-foreground">Bicycle Marketplace</h1>
          </div>
          <p className="text-xl text-muted-foreground font-semibold">
            The best place to Buy, Sell, and Explore amazing bikes!
          </p>
        </div>
      </div>

      {/* Search Bar */}
      <div className="border-b border-border bg-card/50">
        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-wrap gap-4 justify-center items-center">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                placeholder="Search for bikes, brands, sellers..."
                className="pl-12 h-14 text-lg bg-secondary/50"
              />
            </div>
            <Button size="lg" onClick={() => navigate("/bike-filter")} className="gap-2">
              <Filter className="w-5 h-5" />
              Filter Search
            </Button>
            <Button size="lg" onClick={() => navigate("/sell-bike")} variant="secondary" className="gap-2">
              <Tag className="w-5 h-5" />
              Sell a Bike
            </Button>
            <Button size="lg" onClick={() => navigate("/bike-grid")} variant="outline" className="gap-2">
              <Grid3x3 className="w-5 h-5" />
              See All Bikes
            </Button>
          </div>
        </div>
      </div>

      {/* Explore Cards */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <Card className="p-8 text-center hover:shadow-2xl transition-all group bg-gradient-to-br from-primary/10 to-accent/5 border-primary/20">
            <div className="mx-auto w-20 h-20 bg-primary/20 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Tag className="w-10 h-10 text-primary" />
            </div>
            <h3 className="text-2xl font-bold text-primary mb-4">Sell a Bike</h3>
            <p className="text-muted-foreground mb-6">List your bicycle and reach thousands of buyers</p>
            <Button onClick={() => navigate("/sell-bike")} className="w-full">
              Start Selling
            </Button>
          </Card>

          <Card className="p-8 text-center hover:shadow-2xl transition-all group bg-gradient-to-br from-accent/10 to-primary/5 border-accent/20">
            <div className="mx-auto w-20 h-20 bg-accent/20 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Grid3x3 className="w-10 h-10 text-accent" />
            </div>
            <h3 className="text-2xl font-bold text-accent mb-4">All Bicycles</h3>
            <p className="text-muted-foreground mb-6">Browse our complete collection in grid view</p>
            <Button onClick={() => navigate("/bike-grid")} className="w-full">
              Browse Grid
            </Button>
          </Card>

          <Card className="p-8 text-center hover:shadow-2xl transition-all group bg-gradient-to-br from-primary/5 to-accent/10 border-accent/20">
            <div className="mx-auto w-20 h-20 bg-accent/20 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Filter className="w-10 h-10 text-accent" />
            </div>
            <h3 className="text-2xl font-bold text-accent mb-4">Search & Filter</h3>
            <p className="text-muted-foreground mb-6">Find your perfect bike with advanced filters</p>
            <Button onClick={() => navigate("/bike-filter")} className="w-full">
              Apply Filters
            </Button>
          </Card>
        </div>
      </div>

      {/* Showcase */}
      <div className="bg-secondary/30 border-y border-border py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-primary mb-12">
            Top Bikes on Marketplace
          </h2>
          <div className="flex flex-wrap justify-center gap-6">
            {[
              "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=400&q=60",
              "https://images.unsplash.com/photo-1515548214067-9276a0bd4b5b?auto=format&fit=crop&w=400&q=60",
              "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=400&q=60",
            ].map((img, idx) => (
              <img
                key={idx}
                src={img}
                alt="showcase"
                className="w-64 h-40 object-cover rounded-xl shadow-lg hover:scale-105 transition-transform"
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BikeMarketplace;
