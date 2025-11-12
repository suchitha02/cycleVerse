import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { Tag, Upload, ShoppingCart, Edit } from "lucide-react";
import { toast } from "sonner";

interface Bike {
  img: string;
  title: string;
  price: string;
}

const SellBike = () => {
  const [bikes, setBikes] = useState<Bike[]>([]);
  const [formData, setFormData] = useState({
    title: "",
    price: "",
    image: null as File | null,
  });

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFormData({ ...formData, image: e.target.files[0] });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.image) {
      const reader = new FileReader();
      reader.onload = (ev) => {
        if (ev.target?.result) {
          setBikes([
            {
              img: ev.target.result as string,
              title: formData.title,
              price: formData.price,
            },
            ...bikes,
          ]);
          setFormData({ title: "", price: "", image: null });
          toast.success("Bike listed successfully!");
        }
      };
      reader.readAsDataURL(formData.image);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary/20 to-accent/20 border-b border-border">
        <div className="container mx-auto px-4 py-12">
          <div className="flex items-center justify-center gap-3">
            <Tag className="w-10 h-10 text-primary" />
            <h1 className="text-4xl font-black text-foreground">Sell Your Bicycle</h1>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="grid lg:grid-cols-2 gap-12 max-w-7xl mx-auto">
          {/* Form */}
          <Card className="p-8 bg-card">
            <h2 className="text-2xl font-bold text-primary mb-8 flex items-center gap-3">
              <Upload className="w-6 h-6" />
              List a New Bike for Sale
            </h2>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <Label htmlFor="bikeImage" className="text-primary font-semibold">
                  Bike Image
                </Label>
                <Input
                  id="bikeImage"
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  required
                  className="mt-2 bg-secondary/50"
                />
              </div>

              <div>
                <Label htmlFor="bikeTitle" className="text-primary font-semibold">
                  Bike Title
                </Label>
                <Input
                  id="bikeTitle"
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="e.g., Trek FX 3 Disc"
                  maxLength={40}
                  required
                  className="mt-2 bg-secondary/50"
                />
              </div>

              <div>
                <Label htmlFor="bikePrice" className="text-primary font-semibold">
                  Price (₹)
                </Label>
                <Input
                  id="bikePrice"
                  type="number"
                  value={formData.price}
                  onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                  placeholder="e.g., 35000"
                  min="0"
                  max="999999"
                  required
                  className="mt-2 bg-secondary/50"
                />
              </div>

              <Button type="submit" size="lg" className="w-full">
                List Bike for Sale
              </Button>
            </form>
          </Card>

          {/* Listings */}
          <div>
            <h2 className="text-2xl font-bold text-primary mb-6 flex items-center gap-3">
              <Tag className="w-6 h-6" />
              Your Bikes for Sale
            </h2>

            {bikes.length === 0 ? (
              <Card className="p-12 text-center bg-card">
                <Tag className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                <p className="text-xl text-muted-foreground">No bikes listed yet</p>
                <p className="text-sm text-muted-foreground mt-2">
                  Start by adding your first bike using the form
                </p>
              </Card>
            ) : (
              <div className="grid gap-6">
                {bikes.map((bike, idx) => (
                  <Card key={idx} className="p-6 bg-card hover:shadow-xl transition-all">
                    <div className="flex gap-6 items-center">
                      <img
                        src={bike.img}
                        alt={bike.title}
                        className="w-32 h-24 object-cover rounded-lg"
                      />
                      <div className="flex-1">
                        <h3 className="text-xl font-bold text-primary mb-2">{bike.title}</h3>
                        <div className="flex items-center gap-3 mb-3">
                          <span className="text-sm text-muted-foreground">₹</span>
                          <Input
                            type="number"
                            value={bike.price}
                            onChange={(e) => {
                              const updated = [...bikes];
                              updated[idx].price = e.target.value;
                              setBikes(updated);
                            }}
                            className="w-32 h-9 bg-secondary/50"
                          />
                          <Button size="sm" variant="secondary" className="gap-2">
                            <Edit className="w-4 h-4" />
                            Update
                          </Button>
                        </div>
                      </div>
                      <Button className="gap-2">
                        <ShoppingCart className="w-5 h-5" />
                        View
                      </Button>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SellBike;
