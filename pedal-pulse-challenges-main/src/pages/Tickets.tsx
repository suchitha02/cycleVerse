import { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";

interface SeatCategory {
  cat: string;
  price: number;
}

interface ChallengeData {
  name: string;
  seats: SeatCategory[];
}

const challengeData: Record<number, ChallengeData> = {
  1: { name: "Mountain Bike Marathon", seats: [{ cat: "Front", price: 30 }, { cat: "Middle", price: 20 }, { cat: "Back", price: 10 }] },
  2: { name: "City Sprint Race", seats: [{ cat: "Front", price: 25 }, { cat: "Middle", price: 15 }, { cat: "Back", price: 8 }] },
  3: { name: "Endurance 24-Hours Challenge", seats: [{ cat: "VIP Front", price: 50 }, { cat: "Front", price: 35 }, { cat: "General", price: 15 }] },
  4: { name: "Beachside Cycling Relay", seats: [{ cat: "Front Row", price: 40 }, { cat: "Standard", price: 22 }, { cat: "Economy", price: 12 }] },
  5: { name: "Forest Trail Blazer", seats: [{ cat: "VIP Box", price: 60 }, { cat: "Front", price: 30 }, { cat: "Back", price: 14 }] },
  6: { name: "Sunset City Ride", seats: [{ cat: "VIP Sunset", price: 55 }, { cat: "Front", price: 28 }, { cat: "General", price: 11 }] },
};

const Tickets = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { toast } = useToast();
  const [challenge, setChallenge] = useState<ChallengeData | null>(null);
  const [selectedSeating, setSelectedSeating] = useState("");
  const [price, setPrice] = useState(0);
  const [email, setEmail] = useState("");

  useEffect(() => {
    const challengeId = searchParams.get("challengeId");
    if (challengeId) {
      const data = challengeData[parseInt(challengeId)];
      setChallenge(data);
      if (data && data.seats.length > 0) {
        setSelectedSeating(data.seats[0].cat);
        setPrice(data.seats[0].price);
      }
    }
  }, [searchParams]);

  const handleSeatingChange = (value: string) => {
    setSelectedSeating(value);
    const seat = challenge?.seats.find((s) => s.cat === value);
    if (seat) setPrice(seat.price);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    toast({
      title: "Payment Successful!",
      description: "Your tickets have been booked. Check your email for details.",
    });
    const challengeId = searchParams.get("challengeId");
    setTimeout(() => navigate(`/voting?challengeId=${challengeId}&email=${encodeURIComponent(email)}`), 1500);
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
            Audience Tickets & Payment
          </h1>
        </div>
      </header>

      <main className="flex-1 container mx-auto px-4 py-12 flex items-center justify-center">
        <Card className="w-full max-w-lg bg-card border-border shadow-card">
          <CardHeader>
            <CardTitle className="text-2xl text-center text-primary">
              Book Your Tickets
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
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-input border-border focus:border-primary"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="challenge">Challenge</Label>
                <Input
                  id="challenge"
                  name="challenge"
                  value={challenge?.name || ""}
                  readOnly
                  className="bg-muted border-border text-muted-foreground"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="seating">Select Seating Category</Label>
                <Select value={selectedSeating} onValueChange={handleSeatingChange} required>
                  <SelectTrigger className="bg-input border-border focus:border-primary">
                    <SelectValue placeholder="Select seating" />
                  </SelectTrigger>
                  <SelectContent>
                    {challenge?.seats.map((seat) => (
                      <SelectItem key={seat.cat} value={seat.cat}>
                        {seat.cat} - ${seat.price}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <p className="text-sm text-primary font-semibold mt-2">Price: ${price}</p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="paymentMethod">Select Payment Method</Label>
                <Select required>
                  <SelectTrigger className="bg-input border-border focus:border-primary">
                    <SelectValue placeholder="Choose payment method" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="creditcard">Credit Card</SelectItem>
                    <SelectItem value="debitcard">Debit Card</SelectItem>
                    <SelectItem value="netbanking">Net Banking</SelectItem>
                    <SelectItem value="upi">UPI</SelectItem>
                    <SelectItem value="paypal">PayPal</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Button
                type="submit"
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-6 text-lg"
              >
                Pay Now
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

export default Tickets;
