import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Bike, Users } from "lucide-react";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border">
        <div className="container mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-primary">CycleVerse Pro</h1>
              <p className="text-sm text-muted-foreground">Advanced 2D Bike Configurator</p>
            </div>
            <nav className="flex gap-4">
              <Link to="/about">
                <Button variant="outline" className="gap-2">
                  <Users className="w-4 h-4" />
                  About Us
                </Button>
              </Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="container mx-auto px-6">
        <div className="flex flex-col items-center justify-center min-h-[80vh] text-center">
          <div className="mb-8">
            <Bike className="w-24 h-24 text-primary mx-auto mb-6" />
          </div>
          <h2 className="text-6xl font-bold mb-6 text-primary">
            Customize Your Bike
          </h2>
          <p className="text-xl text-muted-foreground mb-12 max-w-2xl">
            Design your perfect ride with premium components. Build a bicycle that matches
            your style and performance needs.
          </p>
          <div className="flex gap-4">
            <Button size="lg" className="text-lg px-8 py-6">
              Start Building
            </Button>
            <Link to="/about">
              <Button size="lg" variant="outline" className="text-lg px-8 py-6">
                Learn More
              </Button>
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Index;
