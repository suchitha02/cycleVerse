import { Card } from "@/components/ui/card";
import { Award, Calendar } from "lucide-react";

const rideHistory = [
  { date: "2025-10-02", event: "UCI Road Worlds", result: "55th Position" },
  { date: "2025-09-15", event: "South Asian Games", result: "Gold Medalist" },
  { date: "2025-08-28", event: "Meerut City Race", result: "2nd Place" },
  { date: "2025-07-10", event: "National Champions", result: "Top 10 Finish" }
];

const RiderProfile = () => {
  return (
    <div className="min-h-screen bg-background py-12 px-6">
      <Card className="max-w-4xl mx-auto p-8 bg-card border-border">
        <div className="flex items-start gap-8 mb-8">
          <img 
            src="https://upload.wikimedia.org/wikipedia/commons/5/53/Arvind_Panwar.jpg" 
            alt="Arvind Panwar"
            className="w-32 h-32 rounded-full object-cover border-4 border-primary shadow-lg shadow-primary/20"
          />
          <div>
            <h1 className="text-4xl font-bold text-primary mb-2">Arvind Panwar</h1>
            <p className="text-xl text-muted-foreground font-semibold mb-4">
              Road Cyclist from Meerut
            </p>
          </div>
        </div>

        <div className="space-y-6">
          <p className="text-lg text-foreground leading-relaxed">
            Arvind Panwar is a dedicated Indian road cyclist who has consistently represented India 
            at national and international competitions. His endurance and resilience make him a 
            prominent athlete in his domain. Arvind has competed in multiple championship events 
            including the UCI Road World Championships and South Asian Games.
          </p>

          <p className="text-lg text-foreground leading-relaxed">
            His professional career is marked by a series of impressive performances, with notable 
            results from regional races to major international tournaments. Arvind continuously 
            works on maintaining peak physical form and adapting to challenging terrains.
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

export default RiderProfile;
