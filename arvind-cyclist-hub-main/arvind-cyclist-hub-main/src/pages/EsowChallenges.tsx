import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Bike, Dumbbell, Heart } from "lucide-react";

const dietItems = [
  { img: "https://images.unsplash.com/photo-1464306076886-deb9afb0eecd?auto=format&fit=crop&w=160&q=60", label: "Fruit Bowl" },
  { img: "https://images.unsplash.com/photo-1519864606228-4c1c1ffe02a2?auto=format&fit=crop&w=160&q=60", label: "Sandwich" },
  { img: "https://images.unsplash.com/photo-1464306076886-deb9afb0eecd?auto=format&fit=crop&w=160&q=60", label: "Orange Juice" }
];

const exercises = [
  "Interval sprints",
  "Hamstring stretches",
  "Leg and Core conditioning"
];

const EsowChallenges = () => {
  return (
    <div className="min-h-screen bg-background py-12 px-6">
      <Card className="max-w-4xl mx-auto p-8 bg-card border-border space-y-8">
        <div>
          <h1 className="text-4xl font-bold text-primary mb-4">
            Challenges & Diet Plan for Esow Alben
          </h1>
          
          <div className="flex items-center gap-2 mb-4">
            <Bike className="w-6 h-6 text-primary" />
            <h2 className="text-2xl font-semibold text-foreground">
              Upcoming Challenge: Asian Track Cup
            </h2>
          </div>

          <p className="text-lg text-muted-foreground leading-relaxed mb-4">
            Esow is preparing for intense high-speed track events demanding power bursts and 
            aerodynamic efficiency. His upcoming challenges call for specialized physical and 
            dietary routines focused on strength and explosive energy.
          </p>

          <p className="text-lg text-muted-foreground leading-relaxed">
            His diet emphasizes fruit and high protein intake, along with interval training and 
            hamstring conditioning exercises.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Heart className="w-5 h-5 text-primary" />
              <h3 className="text-xl font-bold text-foreground">Diet Plan</h3>
            </div>
            <div className="grid grid-cols-3 gap-4">
              {dietItems.map((item, idx) => (
                <Button key={idx} variant="outline" className="p-4 h-auto flex flex-col bg-primary/5 border-primary/20 hover:bg-primary/10">
                  <span className="font-semibold text-sm text-primary">{item.label}</span>
                </Button>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center gap-2 mb-4">
              <Dumbbell className="w-5 h-5 text-primary" />
              <h3 className="text-xl font-bold text-foreground">Exercise Routine</h3>
            </div>
            <ul className="space-y-3">
              {exercises.map((exercise, idx) => (
                <li key={idx} className="flex items-start gap-3 p-3 bg-secondary/50 rounded-lg">
                  <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                  <span className="text-foreground font-medium">{exercise}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex gap-4 justify-center pt-6">
          <Button 
            className="px-8 py-6 text-lg bg-primary hover:bg-primary/90"
            onClick={() => window.open("http://localhost:8082/participation?challengeId=3", "_blank")}
          >
            Participate
          </Button>
          <Button 
            variant="secondary" 
            className="px-8 py-6 text-lg"
            onClick={() => window.open("http://localhost:8082/tickets?challengeId=3", "_blank")}
          >
            Audience Tickets
          </Button>
        </div>
      </Card>
    </div>
  );
};

export default EsowChallenges;
