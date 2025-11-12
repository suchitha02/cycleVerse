import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import bikeYellow from "@/assets/bike-yellow.png";
import bikeRed from "@/assets/bike-red.png";
import bikeSilver from "@/assets/bike-silver.png";
import bikeOrange from "@/assets/bike-orange.png";
import bikeBlack from "@/assets/bike-black.png";
import bikeGreen from "@/assets/bike-green.png";

const products = [
  { name: "RoadRunner R1", color: "City Bike", price: "$4,000", image: bikeYellow },
  { name: "StreetRacer G20", color: "City Bike", price: "$4,000", image: bikeRed },
  { name: "MetaRoad Pro", color: "Racing Bike", price: "$5,000", image: bikeSilver },
  { name: "FireStorm X7", color: "City Bike", image: bikeOrange, price: "$4,320" },
  { name: "NightRider", color: "Cargo Bike", price: "$5,000", image: bikeBlack },
  { name: "EcoGlider G7", color: "Eco Bike", price: "$3,850", image: bikeGreen },
];

const ProductGrid = () => {
  return (
    <section className="py-20 bg-card">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            PRECISION IN MOTION
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Choose the bike that suits your lifestyle and ride in urban environment
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {products.map((product, index) => (
            <Card
              key={index}
              className="overflow-hidden group hover:shadow-xl transition-all duration-300 animate-scale-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="aspect-square bg-secondary p-8 flex items-center justify-center overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="p-6 space-y-3">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-bold text-lg">{product.name}</h3>
                    <p className="text-sm text-accent">{product.color}</p>
                  </div>
                </div>
                <Button variant="outline" className="w-full">
                  Order Now • {product.price}
                </Button>
              </div>
            </Card>
          ))}
        </div>

        <div className="text-center animate-fade-in">
          <Button size="lg" className="bg-primary hover:bg-primary/90">
            View All Products
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ProductGrid;
