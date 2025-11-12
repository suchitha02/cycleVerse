import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Store, ArrowLeft, Search, Home } from "lucide-react";

const allBikes = [
  { id: 1, img: "https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&w=700&q=80", title: "Trek FX 3", meta: "City · ₹35,000", type: "City", price: 35000 },
  { id: 2, img: "https://images.unsplash.com/photo-1532298229144-0ec0c57515c7?auto=format&fit=crop&w=700&q=80", title: "MTB Alpha Pro", meta: "Mountain · ₹40,000", type: "Mountain", price: 40000 },
  { id: 3, img: "https://images.unsplash.com/photo-1511994477422-b69e44bd4ea9?auto=format&fit=crop&w=700&q=80", title: "Cannondale Hybrid", meta: "Hybrid · ₹28,000", type: "Hybrid", price: 28000 },
  { id: 4, img: "https://images.unsplash.com/photo-1505705694340-019e1e335916?auto=format&fit=crop&w=700&q=80", title: "Hero Sprint 29T", meta: "Mountain · ₹21,000", type: "Mountain", price: 21000 },
  { id: 5, img: "https://images.unsplash.com/photo-1571333250630-f0230c320b6d?auto=format&fit=crop&w=700&q=80", title: "Btwin City 900", meta: "City · ₹18,500", type: "City", price: 18500 },
];

const Filter = () => {
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [bikeType, setBikeType] = useState("all");
  const [filteredBikes, setFilteredBikes] = useState(allBikes);

  const applyFilter = () => {
    const min = minPrice ? parseInt(minPrice) : 0;
    const max = maxPrice ? parseInt(maxPrice) : 999999;
    
    const filtered = allBikes.filter(bike => 
      bike.price >= min && 
      bike.price <= max && 
      (bikeType === "all" || bike.type === bikeType)
    );
    
    setFilteredBikes(filtered);
  };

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
            <div className="flex gap-2">
              <Button 
                variant="secondary" 
                size="sm" 
                className="gap-2"
                onClick={() => window.open("http://localhost:8085", "_blank")}
              >
                <Home className="w-4 h-4" />
                Home
              </Button>
              <Link to="/">
                <Button variant="secondary" size="sm" className="gap-2">
                  <ArrowLeft className="w-4 h-4" />
                  Back to Marketplace
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-12">
        <div className="text-center mb-10">
          <h2 className="text-4xl font-black text-foreground mb-2">Filter & Search</h2>
          <p className="text-muted-foreground">Find your perfect bicycle</p>
        </div>

        {/* Filter Controls */}
        <div className="bg-card border border-border rounded-2xl p-8 mb-8">
          <div className="grid md:grid-cols-4 gap-6">
            <div>
              <label className="text-sm font-semibold text-primary mb-2 block">Min Price</label>
              <Input
                type="number"
                placeholder="₹0"
                value={minPrice}
                onChange={(e) => setMinPrice(e.target.value)}
                className="bg-secondary border-border"
              />
            </div>
            <div>
              <label className="text-sm font-semibold text-primary mb-2 block">Max Price</label>
              <Input
                type="number"
                placeholder="₹1 Lakh"
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
                className="bg-secondary border-border"
              />
            </div>
            <div>
              <label className="text-sm font-semibold text-primary mb-2 block">Type</label>
              <Select value={bikeType} onValueChange={setBikeType}>
                <SelectTrigger className="bg-secondary border-border">
                  <SelectValue placeholder="Any" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Any</SelectItem>
                  <SelectItem value="City">City</SelectItem>
                  <SelectItem value="Mountain">Mountain</SelectItem>
                  <SelectItem value="Hybrid">Hybrid</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-end">
              <Button onClick={applyFilter} className="w-full bg-gradient-primary hover:opacity-90 gap-2">
                <Search className="w-4 h-4" />
                Apply Filters
              </Button>
            </div>
          </div>
        </div>

        {/* Results */}
        <div className="bg-card border border-border rounded-2xl p-6">
          {filteredBikes.length > 0 ? (
            <div className="space-y-4">
              {filteredBikes.map((bike) => (
                <div key={bike.id} className="flex items-center gap-6 p-4 bg-secondary rounded-xl hover:bg-secondary/80 transition-colors">
                  <img 
                    src={bike.img} 
                    alt={bike.title}
                    className="w-24 h-20 object-cover rounded-lg"
                  />
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-foreground">{bike.title}</h3>
                    <p className="text-sm text-muted-foreground">{bike.meta}</p>
                  </div>
                  <Link to={`/product/${bike.id}`}>
                    <Button className="bg-gradient-primary hover:opacity-90">
                      View
                    </Button>
                  </Link>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No bikes found matching your filters.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Filter;
