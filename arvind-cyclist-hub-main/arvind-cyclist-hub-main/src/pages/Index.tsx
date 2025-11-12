import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Bike, Settings, Filter, Users, Activity } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Index = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: Settings,
      title: "Bike Configurator",
      description: "Build your dream bike with our advanced 2D configurator",
      path: "/configurator",
      color: "text-primary"
    },
    {
      icon: Filter,
      title: "Filter Bikes",
      description: "Search and filter through our marketplace of bikes",
      path: "/filter",
      color: "text-success"
    },
    {
      icon: Users,
      title: "Riders Showcase",
      description: "Explore profiles of Indian cycling champions",
      path: "/riders",
      color: "text-info"
    },
    {
      icon: Activity,
      title: "Bike Condition",
      description: "Track your bike's condition, score, and maintenance",
      path: "/bike-condition",
      color: "text-warning"
    },
    {
      icon: Bike,
      title: "Challenges",
      description: "View upcoming challenges, diet plans, and training",
      path: "/challenges",
      color: "text-destructive"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="text-center mb-16">
          <h1 className="text-6xl font-bold text-primary mb-4">
            CycleVerse Pro
          </h1>
          <p className="text-2xl text-muted-foreground">
            Advanced Bike Configurator & Cycling Platform
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <Card 
                key={idx} 
                className="p-8 bg-card border-border hover:border-primary/50 transition-all cursor-pointer group"
                onClick={() => navigate(feature.path)}
              >
                <div className="mb-4">
                  <div className="p-3 bg-secondary/50 rounded-xl w-fit group-hover:bg-primary/10 transition-all">
                    <Icon className={`w-8 h-8 ${feature.color}`} />
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-3">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground mb-6">
                  {feature.description}
                </p>
                <Button 
                  className="w-full bg-primary hover:bg-primary/90"
                  onClick={(e) => {
                    e.stopPropagation();
                    navigate(feature.path);
                  }}
                >
                  Explore
                </Button>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Index;
