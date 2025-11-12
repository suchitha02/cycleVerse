import { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";

const challenges: Record<number, string> = {
  1: "Mountain Bike Marathon",
  2: "City Sprint Race",
  3: "Endurance 24-Hours Challenge",
  4: "Beachside Cycling Relay",
  5: "Forest Trail Blazer",
  6: "Sunset City Ride",
};

const Participation = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { toast } = useToast();
  const [challengeName, setChallengeName] = useState("");

  useEffect(() => {
    const challengeId = searchParams.get("challengeId");
    if (challengeId) {
      setChallengeName(challenges[parseInt(challengeId)] || "");
    }
  }, [searchParams]);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    toast({
      title: "Registration Successful!",
      description: "Thank you for participating. We'll contact you soon.",
    });
    setTimeout(() => navigate("/"), 1500);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-card/50 backdrop-blur-sm border-b border-border">
        <div className="container mx-auto px-4 py-6">
          <button
            onClick={() => navigate("/")}
            className="text-primary hover:text-primary/80 transition-colors mb-2"
          >
            ← Back to Challenges
          </button>
          <h1 className="text-2xl md:text-3xl font-bold text-primary">
            Participation Form
          </h1>
        </div>
      </header>

      <main className="flex-1 container mx-auto px-4 py-12 flex items-center justify-center">
        <Card className="w-full max-w-lg bg-card border-border shadow-card">
          <CardHeader>
            <CardTitle className="text-2xl text-center text-primary">
              Register to Compete
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input
                  id="name"
                  name="name"
                  required
                  className="bg-input border-border focus:border-primary"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  required
                  className="bg-input border-border focus:border-primary"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number</Label>
                <Input
                  id="phone"
                  name="phone"
                  type="tel"
                  pattern="[0-9]{10}"
                  placeholder="10-digit number"
                  required
                  className="bg-input border-border focus:border-primary"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="age">Age</Label>
                <Input
                  id="age"
                  name="age"
                  type="number"
                  min="10"
                  max="80"
                  required
                  className="bg-input border-border focus:border-primary"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="experience">Cycling Experience (years)</Label>
                <Input
                  id="experience"
                  name="experience"
                  type="number"
                  min="0"
                  max="50"
                  required
                  className="bg-input border-border focus:border-primary"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="challenge">Challenge</Label>
                <Input
                  id="challenge"
                  name="challenge"
                  value={challengeName}
                  readOnly
                  className="bg-muted border-border text-muted-foreground"
                />
              </div>

              <Button
                type="submit"
                className="w-full bg-gradient-primary hover:opacity-90 transition-opacity text-primary-foreground font-semibold py-6 text-lg"
              >
                Submit Registration
              </Button>
            </form>
          </CardContent>
        </Card>
      </main>

      <footer className="bg-card/50 backdrop-blur-sm border-t border-border py-4">
        <div className="container mx-auto px-4 text-center text-muted-foreground text-sm">
          © 2025 Bicycle Challenges
        </div>
      </footer>
    </div>
  );
};

export default Participation;
