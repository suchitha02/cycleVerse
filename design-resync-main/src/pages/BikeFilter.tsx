import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card } from "@/components/ui/card";
import { Search, Filter } from "lucide-react";

interface Bike {
  img: string;
  title: string;
  meta: string;
  type: string;
  price: number;
}

const BikeFilter = () => {
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [bikeType, setBikeType] = useState("");

  const allBikes: Bike[] = [
    {
      img: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=700&q=60",
      title: "Trek FX 3",
      meta: "City · ₹35,000",
      type: "City",
      price: 35000,
    },
    {
      img: "https://images.unsplash.com/photo-1515548214067-9276a0bd4b5b?auto=format&fit=crop&w=700&q=60",
      title: "MTB Alpha Pro",
      meta: "Mountain · ₹40,000",
      type: "Mountain",
      price: 40000,
    },
    {
      img: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=700&q=60",
      title: "Cannondale Hybrid",
      meta: "Hybrid · ₹28,000",
      type: "Hybrid",
      price: 28000,
    },
    {
      img: "https://images.unsplash.com/photo-1441123100240-f9f3f77edc5e?auto=format&fit=crop&w=700&q=60",
      title: "Hero Sprint 29T",
      meta: "Mountain · ₹21,000",
      type: "Mountain",
      price: 21000,
    },
    {
      img: "https://images.unsplash.com/photo-1510626176961-4b57d4fbad04?auto=format&fit=crop&w=700&q=60",
      title: "Btwin City 900",
      meta: "City · ₹18,500",
      type: "City",
      price: 18500,
    },
  ];

  const filteredBikes = allBikes.filter((bike) => {
    const min = minPrice ? parseInt(minPrice) : 0;
    const max = maxPrice ? parseInt(maxPrice) : 999999;
    return (
      bike.price >= min &&
      bike.price <= max &&
      (bikeType === "" || bike.type === bikeType)
    );
  });

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary/20 to-accent/20 border-b border-border">
        <div className="container mx-auto px-4 py-12">
          <div className="flex items-center justify-center gap-3">
            <Search className="w-10 h-10 text-primary" />
            <h1 className="text-4xl font-black text-foreground">Filter & Search Bicycles</h1>
          </div>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="border-b border-border bg-card/50">
        <div className="container mx-auto px-4 py-8">
          <form
            onSubmit={(e) => e.preventDefault()}
            className="flex flex-wrap gap-6 justify-center items-end"
          >
            <div className="space-y-2">
              <label className="text-sm font-semibold text-primary">Min Price</label>
              <Input
                type="number"
                placeholder="₹0"
                value={minPrice}
                onChange={(e) => setMinPrice(e.target.value)}
                className="w-32 bg-secondary/50"
                min="0"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-primary">Max Price</label>
              <Input
                type="number"
                placeholder="₹1 Lakh"
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
                className="w-32 bg-secondary/50"
                min="0"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-primary">Bike Type</label>
              <Select value={bikeType} onValueChange={setBikeType}>
                <SelectTrigger className="w-40 bg-secondary/50">
                  <SelectValue placeholder="Any Type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="">Any Type</SelectItem>
                  <SelectItem value="City">City</SelectItem>
                  <SelectItem value="Mountain">Mountain</SelectItem>
                  <SelectItem value="Hybrid">Hybrid</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Button type="submit" size="lg" className="gap-2">
              <Filter className="w-5 h-5" />
              Apply Filters
            </Button>
          </form>
        </div>
      </div>

      {/* Results */}
      <div className="container mx-auto px-4 py-12">
        <Card className="max-w-4xl mx-auto bg-card p-6">
          {filteredBikes.length > 0 ? (
            <div className="space-y-4">
              {filteredBikes.map((bike, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-6 p-4 rounded-lg bg-secondary/20 hover:bg-secondary/40 transition-all border border-border"
                >
                  <img
                    src={bike.img}
                    alt={bike.title}
                    className="w-24 h-20 object-cover rounded-lg"
                  />
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-primary">{bike.title}</h3>
                    <p className="text-muted-foreground">{bike.meta}</p>
                  </div>
                  <Button>View Details</Button>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-xl text-muted-foreground">No bikes found matching your filters.</p>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
};

export default BikeFilter;
