import { useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

interface Contestant {
  id: number;
  name: string;
}

const contestants: Contestant[] = [
  { id: 1, name: "Alice Johnson" },
  { id: 2, name: "Bob Smith" },
  { id: 3, name: "Carol Lee" },
  { id: 4, name: "David Miller" },
  { id: 5, name: "Emma Watson" },
];

const Voting = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { toast } = useToast();

  useEffect(() => {
    const email = searchParams.get("email");
    if (!email) {
      toast({
        title: "Access Denied",
        description: "Please register as audience first.",
        variant: "destructive",
      });
      navigate("/");
    }
  }, [searchParams, navigate, toast]);

  const handleVote = (contestantId: number, contestantName: string) => {
    toast({
      title: "Vote Recorded!",
      description: `Thank you for voting for ${contestantName}!`,
    });
  };

  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-primary/20 backdrop-blur-sm border-b border-primary">
        <div className="container mx-auto px-4 py-6">
          <button
            onClick={() => navigate("/")}
            className="text-primary hover:text-primary/80 transition-colors mb-2"
          >
            ← Back to Challenges
          </button>
          <h1 className="text-2xl md:text-3xl font-bold text-primary">
            Vote for Your Favorite Contestants
          </h1>
        </div>
      </header>

      <main className="flex-1 container mx-auto px-4 py-12">
        <Card className="max-w-3xl mx-auto bg-card border-border shadow-card">
          <CardHeader>
            <CardTitle className="text-center text-xl text-primary">
              Cast Your Vote
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {contestants.map((contestant) => (
              <div
                key={contestant.id}
                className="flex items-center justify-between p-4 rounded-lg bg-secondary/50 border border-border hover:border-primary transition-colors"
              >
                <span className="text-lg font-semibold text-foreground">
                  {contestant.name}
                </span>
                <Button
                  onClick={() => handleVote(contestant.id, contestant.name)}
                  className="bg-success hover:bg-success/90 text-success-foreground"
                >
                  Vote
                </Button>
              </div>
            ))}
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

export default Voting;
