import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Bike, Store, ShieldCheck } from "lucide-react";

const Index = () => {
  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-8">
      <div className="text-center space-y-8 max-w-4xl">
        <div className="flex items-center justify-center gap-4 mb-8">
          <Bike size={64} className="text-primary" />
          <h1 className="text-6xl font-black text-primary">CycleVerse Pro</h1>
        </div>
        
        <p className="text-2xl text-muted-foreground font-semibold">
          Advanced 2D Bike Configurator
        </p>
        
        <p className="text-xl text-foreground">
          Design your perfect ride with premium components
        </p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12">
          <Link to="/contact">
            <Button variant="outline" className="w-full h-16 text-lg">
              Contact
            </Button>
          </Link>
          <Link to="/chatbot">
            <Button variant="outline" className="w-full h-16 text-lg">
              Chatbot
            </Button>
          </Link>
          <Link to="/community">
            <Button variant="outline" className="w-full h-16 text-lg">
              Community
            </Button>
          </Link>
          <Link to="/faq">
            <Button variant="outline" className="w-full h-16 text-lg">
              FAQ
            </Button>
          </Link>
          <Link to="/login">
            <Button className="w-full h-16 text-lg">
              Login
            </Button>
          </Link>
          <Link to="/signup">
            <Button className="w-full h-16 text-lg">
              Sign Up
            </Button>
          </Link>
          <Link to="/subscription">
            <Button variant="outline" className="w-full h-16 text-lg">
              Subscription
            </Button>
          </Link>
          <Link to="/bike-marketplace">
            <Button variant="outline" className="w-full h-16 text-lg flex items-center gap-2">
              <Store size={20} />
              Marketplace
            </Button>
          </Link>
          <Link to="/terms-privacy">
            <Button variant="outline" className="w-full h-16 text-lg flex items-center gap-2">
              <ShieldCheck size={20} />
              Terms
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Index;
