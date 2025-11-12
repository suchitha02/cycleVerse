import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Grid3x3, MapPin } from "lucide-react";

const BikeGrid = () => {
  const bikes = [
    {
      img: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=700&q=60",
      title: "Trek FX 3 Disc 2022",
      type: "City",
      location: "Bengaluru",
      price: "₹35,000",
    },
    {
      img: "https://images.unsplash.com/photo-1515548214067-9276a0bd4b5b?auto=format&fit=crop&w=700&q=60",
      title: "MTB Alpha Pro",
      type: "Mountain",
      location: "Delhi",
      price: "₹40,000",
    },
    {
      img: "https://images.unsplash.com/photo-1510626176961-4b57d4fbad04?auto=format&fit=crop&w=700&q=60",
      title: "Canyon Beach Cruiser",
      type: "Beach",
      location: "Chennai",
      price: "₹25,000",
    },
    {
      img: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=700&q=60",
      title: "Cannondale Hybrid",
      type: "Hybrid",
      location: "Pune",
      price: "₹28,000",
    },
    {
      img: "https://images.unsplash.com/photo-1441123100240-f9f3f77edc5e?auto=format&fit=crop&w=700&q=60",
      title: "Hero Sprint 29T",
      type: "Mountain",
      location: "Delhi",
      price: "₹21,000",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary/20 to-accent/20 border-b border-border">
        <div className="container mx-auto px-4 py-12">
          <div className="flex items-center justify-center gap-3">
            <Grid3x3 className="w-10 h-10 text-primary" />
            <h1 className="text-4xl font-black text-foreground">All Bicycles - Grid View</h1>
          </div>
        </div>
      </div>

      {/* Grid */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {bikes.map((bike, idx) => (
            <Card
              key={idx}
              className="overflow-hidden hover:shadow-2xl transition-all duration-300 group bg-card border-border"
            >
              <div className="relative overflow-hidden">
                <img
                  src={bike.img}
                  alt={bike.title}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute top-3 right-3 bg-primary text-primary-foreground px-3 py-1 rounded-full text-xs font-bold">
                  {bike.type}
                </div>
              </div>
              
              <div className="p-6 space-y-3">
                <h3 className="text-lg font-bold text-primary">{bike.title}</h3>
                
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <MapPin className="w-4 h-4" />
                  <span>{bike.location}</span>
                </div>
                
                <p className="text-2xl font-black text-foreground">{bike.price}</p>
                
                <Button className="w-full">View Details</Button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BikeGrid;
