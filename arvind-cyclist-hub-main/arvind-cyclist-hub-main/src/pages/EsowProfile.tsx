import { Card } from "@/components/ui/card";
import { Award, Calendar } from "lucide-react";

const rideHistory = [
  { date: "2025-09-29", event: "Asian Track Cup", result: "Silver Medal" },
  { date: "2025-09-18", event: "Track Nationals", result: "Gold Medal" },
  { date: "2025-08-24", event: "CFI Invitational", result: "Bronze Medal" },
  { date: "2025-07-15", event: "State Sprint Championship", result: "1st Place" }
];

const EsowProfile = () => {
  return (
    <div className="min-h-screen bg-background py-12 px-6">
      <Card className="max-w-4xl mx-auto p-8 bg-card border-border">
        <div className="flex items-start gap-8 mb-8">
          <img 
            src="https://pbs.twimg.com/profile_images/1130810155235282949/uAgEVx8B_400x400.jpg" 
            alt="Esow Alben"
            className="w-32 h-32 rounded-full object-cover border-4 border-primary shadow-lg shadow-primary/20"
          />
          <div>
            <h1 className="text-4xl font-bold text-primary mb-2">Esow Alben</h1>
            <p className="text-xl text-muted-foreground font-semibold mb-4">
              Track Cyclist from Andaman
            </p>
          </div>
        </div>

        <div className="space-y-6">
          <p className="text-lg text-foreground leading-relaxed">
            Esow Alben is a rising star in Indian track cycling, having earned significant medals 
            including silver at the Asian Track Cup. Known for his explosive speed and track tactics, 
            Esow is a consistent performer on the national and international stage.
          </p>

          <p className="text-lg text-foreground leading-relaxed">
            His dedication to training and passion for sprint cycling have earned him recognition. 
            Off the track, Esow keeps a rigorous maintenance routine for his custom track bike setup.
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

export default EsowProfile;
