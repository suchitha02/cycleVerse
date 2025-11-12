import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { AlertCircle } from "lucide-react";

const ChayanikaBike = () => {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-6">
      <Card className="max-w-lg w-full p-8 bg-card border-border space-y-6">
        <h1 className="text-3xl font-bold text-primary text-center">
          Giant Propel Advanced
        </h1>

        <div className="space-y-6">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-lg font-semibold text-foreground">Condition</span>
              <span className="text-success font-bold">87%</span>
            </div>
            <Progress value={87} className="h-3 bg-secondary">
              <div className="h-full bg-success rounded-full transition-all" style={{ width: '87%' }} />
            </Progress>
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-lg font-semibold text-foreground">Score</span>
              <span className="text-primary font-bold">7.9 / 10</span>
            </div>
            <Progress value={79} className="h-3 bg-secondary">
              <div className="h-full bg-primary rounded-full transition-all" style={{ width: '79%' }} />
            </Progress>
          </div>

          <div className="bg-secondary/50 rounded-xl p-4">
            <div className="flex items-center justify-between">
              <span className="text-lg font-semibold text-foreground">Total Mileage</span>
              <span className="text-2xl font-bold text-primary">5,250 km</span>
            </div>
          </div>

          <div className="bg-warning/10 border border-warning rounded-xl p-4 flex items-start gap-3 cursor-pointer hover:bg-warning/20 transition-all">
            <AlertCircle className="w-6 h-6 text-warning flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-bold text-warning mb-1">Wheel Alignment Due Soon</p>
              <p className="text-sm text-muted-foreground">
                Maintenance Reminder: Wheel alignment due on 2025-11-01
              </p>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default ChayanikaBike;
