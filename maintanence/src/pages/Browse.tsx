import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Store, ArrowLeft, Home } from "lucide-react";

const bikes = [
  { id: 1, title: "Trek FX 3 Disc 2022", type: "City", location: "Bengaluru", price: 35000, img: "https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&w=700&q=80" },
  { id: 2, title: "MTB Alpha Pro", type: "Mountain", location: "Delhi", price: 40000, img: "https://images.unsplash.com/photo-1532298229144-0ec0c57515c7?auto=format&fit=crop&w=700&q=80" },
  { id: 3, title: "Canyon Beach Cruiser", type: "Beach", location: "Chennai", price: 25000, img: "https://images.unsplash.com/photo-1511994477422-b69e44bd4ea9?auto=format&fit=crop&w=700&q=80" },
  { id: 4, title: "Cannondale Hybrid", type: "Hybrid", location: "Pune", price: 28000, img: "https://images.unsplash.com/photo-1505705694340-019e1e335916?auto=format&fit=crop&w=700&q=80" },
  { id: 5, title: "Hero Sprint 29T", type: "Mountain", location: "Delhi", price: 21000, img: "https://images.unsplash.com/photo-1571333250630-f0230c320b6d?auto=format&fit=crop&w=700&q=80" },
  { id: 6, title: "Giant Escape 3", type: "City", location: "Mumbai", price: 32000, img: "https://images.unsplash.com/photo-1576435728678-68d0fbf94e91?auto=format&fit=crop&w=700&q=80" },
];

const Browse = () => {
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
          <h2 className="text-4xl font-black text-foreground mb-2">All Bicycles</h2>
          <p className="text-muted-foreground">Browse our complete collection of premium bikes</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {bikes.map((bike, index) => (
            <div 
              key={bike.id} 
              className="bg-card border border-border rounded-2xl overflow-hidden hover:border-primary hover:shadow-glow transition-all duration-300 animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="h-56 overflow-hidden bg-secondary">
                <img 
                  src={bike.img} 
                  alt={bike.title}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="text-lg font-bold text-foreground">{bike.title}</h3>
                  <span className="text-xs bg-primary/10 text-primary px-3 py-1 rounded-full font-medium">
                    {bike.type}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground mb-4">{bike.location}</p>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-black text-primary">₹{bike.price.toLocaleString()}</span>
                  <Link to={`/product/${bike.id}`}>
                    <Button className="bg-gradient-primary hover:opacity-90">
                      View Details
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Browse;
