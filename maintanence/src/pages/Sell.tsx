import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Store, ArrowLeft, Upload, Home } from "lucide-react";
import { toast } from "sonner";

interface Bike {
  img: string;
  title: string;
  price: string;
}

const Sell = () => {
  const [bikes, setBikes] = useState<Bike[]>([]);
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [imagePreview, setImagePreview] = useState<string>("");

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!imagePreview || !title || !price) {
      toast.error("Please fill in all fields");
      return;
    }
    
    setBikes([{ img: imagePreview, title, price }, ...bikes]);
    setTitle("");
    setPrice("");
    setImagePreview("");
    toast.success("Bike listed successfully!");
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
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Listing Form */}
          <div className="bg-card border border-border rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-primary mb-6">List a New Bike for Sale</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="text-sm font-semibold text-foreground mb-2 block">Bike Image</label>
                <div className="relative">
                  <Input
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    className="bg-secondary border-border"
                    required
                  />
                  {imagePreview && (
                    <img 
                      src={imagePreview} 
                      alt="Preview" 
                      className="mt-4 w-full h-48 object-cover rounded-lg"
                    />
                  )}
                </div>
              </div>

              <div>
                <label className="text-sm font-semibold text-foreground mb-2 block">Bike Title</label>
                <Input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g., Trek FX 3 Disc 2022"
                  maxLength={40}
                  className="bg-secondary border-border"
                  required
                />
              </div>

              <div>
                <label className="text-sm font-semibold text-foreground mb-2 block">Price (₹)</label>
                <Input
                  type="number"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  placeholder="35000"
                  min="0"
                  max="999999"
                  className="bg-secondary border-border"
                  required
                />
              </div>

              <Button type="submit" className="w-full bg-gradient-primary hover:opacity-90 gap-2">
                <Upload className="w-4 h-4" />
                List Bike
              </Button>
            </form>
          </div>

          {/* Your Listings */}
          <div className="bg-card border border-border rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-primary mb-6">Your Bikes for Sale</h2>
            {bikes.length > 0 ? (
              <div className="space-y-4">
                {bikes.map((bike, idx) => (
                  <div key={idx} className="bg-secondary rounded-xl p-4 flex items-center gap-4 animate-slide-in">
                    <img 
                      src={bike.img} 
                      alt={bike.title}
                      className="w-24 h-20 object-cover rounded-lg"
                    />
                    <div className="flex-1">
                      <h3 className="font-bold text-foreground">{bike.title}</h3>
                      <p className="text-lg text-primary font-bold">₹{bike.price}</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-muted-foreground">No bikes listed yet. Start by adding your first bike!</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sell;
