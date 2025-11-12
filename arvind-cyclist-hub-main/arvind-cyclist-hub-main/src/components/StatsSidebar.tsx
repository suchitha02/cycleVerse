import { Star, DollarSign, Weight } from "lucide-react";
import { Progress } from "@/components/ui/progress";

export const StatsSidebar = () => {
  return (
    <aside className="w-80 bg-sidebar border-l border-sidebar-border p-6">
      <div className="space-y-8">
        <div>
          <h2 className="text-2xl font-bold text-primary mb-2">
            Customize Your Bike
          </h2>
          <p className="text-sm text-muted-foreground">
            Design your perfect ride with premium components
          </p>
        </div>

        <div className="bg-card rounded-xl p-6 border border-border">
          <h3 className="text-lg font-bold text-foreground mb-4">Build Progress</h3>
          <Progress value={0} className="h-2 mb-2" />
          <p className="text-2xl font-bold text-center text-foreground">0% Complete</p>
        </div>

        <div className="space-y-4">
          <div className="flex items-center gap-4 p-4 bg-secondary/50 rounded-xl">
            <div className="p-3 bg-primary/10 rounded-lg">
              <Star className="w-6 h-6 text-primary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Parts</p>
              <p className="text-2xl font-bold text-foreground">0</p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-4 bg-secondary/50 rounded-xl">
            <div className="p-3 bg-primary/10 rounded-lg">
              <DollarSign className="w-6 h-6 text-primary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Total Price</p>
              <p className="text-2xl font-bold text-foreground">$0.00</p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-4 bg-secondary/50 rounded-xl">
            <div className="p-3 bg-primary/10 rounded-lg">
              <Weight className="w-6 h-6 text-primary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Weight</p>
              <p className="text-2xl font-bold text-foreground">0.0kg</p>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
};
