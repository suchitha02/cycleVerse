import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface Challenge {
  id: number;
  name: string;
  date: string;
  description: string;
  image: string;
}

const challenges: Challenge[] = [
  {
    id: 1,
    name: "Mountain Bike Marathon",
    date: "2025-11-14",
    description: "Test your endurance in the mountains.",
    image: "https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=800&q=60",
  },
  {
    id: 2,
    name: "City Sprint Race",
    date: "2025-11-22",
    description: "Fast paced sprint in the urban jungle.",
    image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=800&q=60",
  },
  {
    id: 3,
    name: "Endurance 24-Hours Challenge",
    date: "2025-12-05",
    description: "Non-stop cycling for 24 hours.",
    image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=800&q=60",
  },
  {
    id: 4,
    name: "Beachside Cycling Relay",
    date: "2025-11-29",
    description: "Team relay race along the beach promenade.",
    image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=60",
  },
  {
    id: 5,
    name: "Forest Trail Blazer",
    date: "2025-12-12",
    description: "Navigate through challenging forest trails.",
    image: "/forest_trail_blazer.jpg",
  },
  {
    id: 6,
    name: "Sunset City Ride",
    date: "2025-12-20",
    description: "Enjoy a beautiful sunset ride through the city streets.",
    image: "https://images.unsplash.com/photo-1470770903676-69b98201ea1c?auto=format&fit=crop&w=800&q=60",
  },
];

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen">
      <header className="bg-card/50 backdrop-blur-sm border-b border-border sticky top-0 z-50">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-primary tracking-tight">
                Bicycle Challenges
              </h1>
              <p className="text-muted-foreground mt-2">Ongoing Competitions</p>
            </div>
            <button 
              className="px-4 py-2 rounded-lg bg-primary hover:bg-primary/90 transition-colors text-sm font-medium text-white"
              onClick={() => window.open("http://localhost:8080", "_blank")}
            >
              🏠 Home
            </button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {challenges.map((challenge) => (
            <Card
              key={challenge.id}
              className="bg-card border-border overflow-hidden group hover:shadow-glow transition-all duration-300 hover:-translate-y-2"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={challenge.image}
                  alt={challenge.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card/90 to-transparent" />
              </div>
              
              <CardHeader>
                <CardTitle className="text-xl text-primary">{challenge.name}</CardTitle>
                <CardDescription className="text-muted-foreground">
                  Date: {challenge.date}
                </CardDescription>
              </CardHeader>

              <CardContent>
                <p className="text-foreground/90">{challenge.description}</p>
              </CardContent>

              <CardFooter className="flex gap-3 flex-wrap">
                <Button
                  onClick={() => navigate(`/participation?challengeId=${challenge.id}`)}
                  className="bg-success hover:bg-success/90 text-success-foreground"
                >
                  Participate
                </Button>
                <Button
                  onClick={() => navigate(`/tickets?challengeId=${challenge.id}`)}
                  variant="secondary"
                  className="bg-primary hover:bg-primary/90 text-primary-foreground"
                >
                  Audience Tickets
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </main>

      <footer className="bg-card/50 backdrop-blur-sm border-t border-border mt-16 py-6">
        <div className="container mx-auto px-4 text-center text-muted-foreground">
          © 2025 Bicycle Challenges. All rights reserved.
        </div>
      </footer>
    </div>
  );
};

export default Home;
