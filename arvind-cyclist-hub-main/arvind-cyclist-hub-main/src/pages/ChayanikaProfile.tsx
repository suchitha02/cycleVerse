import { Card } from "@/components/ui/card";
import { Award, Calendar } from "lucide-react";

const rideHistory = [
  { date: "2025-09-06", event: "Asia Cup", result: "Bronze Medal" },
  { date: "2025-08-19", event: "Track Elite", result: "Finalist" },
  { date: "2025-07-31", event: "Kerala Sprint", result: "Gold Medalist" },
  { date: "2025-06-05", event: "State Track Games", result: "2nd Place" }
];

const ChayanikaProfile = () => {
  return (
    <div className="min-h-screen bg-background py-12 px-6">
      <Card className="max-w-4xl mx-auto p-8 bg-card border-border">
        <div className="flex items-start gap-8 mb-8">
          <img 
            src="https://thebridge.in/h-upload/2021/12/10/20618-chayanika-gogoi.jpeg" 
            alt="Chayanika Gogoi"
            className="w-32 h-32 rounded-full object-cover border-4 border-primary shadow-lg shadow-primary/20"
          />
          <div>
            <h1 className="text-4xl font-bold text-primary mb-2">Chayanika Gogoi</h1>
            <p className="text-xl text-muted-foreground font-semibold mb-4">
              Track Cyclist from Assam
            </p>
          </div>
        </div>

        <div className="space-y-6">
          <p className="text-lg text-foreground leading-relaxed">
            Chayanika Gogoi is an accomplished track cyclist known for her agility and speed. 
            With several medals from state and national level events, she represents Assam with pride.
          </p>

          <p className="text-lg text-foreground leading-relaxed">
            She emphasizes track-specific training and keeps her equipment in prime condition, 
            carefully monitoring maintenance and performance on her bike.
          </p>

          <div className="pt-6">
            <div className="flex items-center gap-2 mb-4">
              <Award className="w-6 h-6 text-primary" />
              <h2 className="text-2xl font-bold text-primary">Ride History</h2>
            </div>

            <div className="space-y-3">
              {rideHistory.map((ride, idx) => (
                <Card key={idx} className="p-4 bg-secondary/50 border-border hover:border-primary/50 transition-all">
                  <div className="flex items-start gap-4">
                    <div className="p-2 bg-primary/10 rounded-lg">
                      <Calendar className="w-5 h-5 text-primary" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <h3 className="font-bold text-foreground text-lg">{ride.event}</h3>
                        <span className="text-sm text-muted-foreground">{ride.date}</span>
                      </div>
                      <p className="text-primary font-semibold mt-1">{ride.result}</p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default ChayanikaProfile;
