import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card } from "@/components/ui/card";
import { useNavigate } from "react-router-dom";

interface Bike {
  img: string;
  title: string;
  meta: string;
  type: string;
  price: number;
}

const allBikes: Bike[] = [
  { img: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=700&q=60", title: "Trek FX 3", meta: "City · ₹35,000", type: "City", price: 35000 },
  { img: "https://images.unsplash.com/photo-1515548214067-9276a0bd4b5b?auto=format&fit=crop&w=700&q=60", title: "MTB Alpha Pro", meta: "Mountain · ₹40,000", type: "Mountain", price: 40000 },
  { img: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=700&q=60", title: "Cannondale Hybrid", meta: "Hybrid · ₹28,000", type: "Hybrid", price: 28000 },
  { img: "https://images.unsplash.com/photo-1441123100240-f9f3f77edc5e?auto=format&fit=crop&w=700&q=60", title: "Hero Sprint 29T", meta: "Mountain · ₹21,000", type: "Mountain", price: 21000 },
  { img: "https://images.unsplash.com/photo-1510626176961-4b57d4fbad04?auto=format&fit=crop&w=700&q=60", title: "Btwin City 900", meta: "City · ₹18,500", type: "City", price: 18500 }
];

const FilterBikes = () => {
  const navigate = useNavigate();
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [bikeType, setBikeType] = useState("");
  const [filteredBikes, setFilteredBikes] = useState(allBikes);

  const applyFilter = () => {
    const min = Number(minPrice) || 0;
    const max = Number(maxPrice) || 999999;
    const filtered = allBikes.filter(
      b => b.price >= min && b.price <= max && (bikeType === "" || b.type === bikeType)
    );
    setFilteredBikes(filtered);
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="bg-primary/10 backdrop-blur-sm py-12 text-center border-b border-border">
        <h1 className="text-4xl font-bold text-primary">Filter/Search Bicycles</h1>
      </header>

      <div className="max-w-6xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          <Card className="p-6 bg-card border-border">
            <label className="block text-sm font-bold text-primary mb-2">Min Price</label>
            <Input
              type="number"
              placeholder="₹0"
              value={minPrice}
              onChange={(e) => setMinPrice(e.target.value)}
              className="bg-secondary border-border"
            />
          </Card>

          <Card className="p-6 bg-card border-border">
            <label className="block text-sm font-bold text-primary mb-2">Max Price</label>
            <Input
              type="number"
              placeholder="₹1 Lakh"
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
              className="bg-secondary border-border"
            />
          </Card>

          <Card className="p-6 bg-card border-border">
            <label className="block text-sm font-bold text-primary mb-2">Type</label>
            <Select value={bikeType} onValueChange={setBikeType}>
              <SelectTrigger className="bg-secondary border-border">
                <SelectValue placeholder="Any" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="">Any</SelectItem>
                <SelectItem value="City">City</SelectItem>
                <SelectItem value="Mountain">Mountain</SelectItem>
                <SelectItem value="Hybrid">Hybrid</SelectItem>
              </SelectContent>
            </Select>
          </Card>

          <div className="flex items-end">
            <Button onClick={applyFilter} className="w-full h-12 bg-primary hover:bg-primary/90">
              Apply Filters
            </Button>
          </div>
        </div>

        <div className="space-y-4">
          {filteredBikes.length > 0 ? (
            filteredBikes.map((bike, idx) => (
              <Card key={idx} className="p-6 bg-card border-border flex items-center gap-6 hover:border-primary/50 transition-all">
                <img src={bike.img} alt={bike.title} className="w-24 h-20 object-cover rounded-lg" />
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-foreground">{bike.title}</h3>
                  <p className="text-muted-foreground">{bike.meta}</p>
                </div>
                <Button className="bg-success hover:bg-success/90">View</Button>
              </Card>
            ))
          ) : (
            <Card className="p-12 text-center bg-card border-border">
              <p className="text-destructive text-lg">No bikes found for filter.</p>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};

export default FilterBikes;
