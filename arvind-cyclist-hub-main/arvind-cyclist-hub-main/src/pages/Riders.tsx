import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

const riders = [
  {
    name: "Arvind Panwar",
    description: "Road Cyclist from Meerut known for endurance",
    image: "/arvind.jpg",
    profilePath: "/profile/arvind",
    bikePath: "/bike-condition/arvind",
    challengesPath: "/challenges/arvind"
  },
  {
    name: "Esow Alben",
    description: "Track Cyclist from Andaman with multiple titles",
    image: "/elben.jpg",
    profilePath: "/profile/esow",
    bikePath: "/bike-condition/esow",
    challengesPath: "/challenges/esow"
  },
  {
    name: "Chayanika Gogoi",
    description: "Track Specialist and medalist from Assam",
    image: "https://thebridge.in/h-upload/2021/12/10/20618-chayanika-gogoi.jpeg",
    profilePath: "/profile/chayanika",
    bikePath: "/bike-condition/chayanika",
    challengesPath: "/challenges/chayanika"
  }
];

const Riders = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background py-12 px-6">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-5xl font-bold text-primary text-center mb-12">
          Indian Cyclists Showcase
        </h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {riders.map((rider, idx) => (
            <Card key={idx} className="p-6 bg-card border-border hover:border-primary/50 transition-all flex flex-col items-center text-center">
              <img 
                src={rider.image}
                alt={rider.name}
                className="w-24 h-24 rounded-full object-cover border-4 border-primary shadow-lg shadow-primary/20 mb-4"
              />
              <h3 className="text-2xl font-bold text-primary mb-2">{rider.name}</h3>
              <p className="text-muted-foreground mb-6">{rider.description}</p>
              
              <div className="flex flex-col gap-3 w-full">
                <Button 
                  onClick={() => navigate(rider.profilePath)}
                  className="w-full bg-primary hover:bg-primary/90"
                >
                  View Profile
                </Button>
                <Button 
                  onClick={() => navigate(rider.bikePath)}
                  variant="secondary"
                  className="w-full"
                >
                  Bike Condition
                </Button>
                <Button 
                  onClick={() => navigate(rider.challengesPath)}
                  variant="outline"
                  className="w-full"
                >
                  Challenges
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Riders;
