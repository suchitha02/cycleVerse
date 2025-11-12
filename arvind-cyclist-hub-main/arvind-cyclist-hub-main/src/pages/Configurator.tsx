import { Button } from "@/components/ui/button";
import { Save, Download } from "lucide-react";
import { CategorySidebar } from "@/components/CategorySidebar";
import { BikeCanvas } from "@/components/BikeCanvas";
import { StatsSidebar } from "@/components/StatsSidebar";

const Configurator = () => {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <header className="bg-card border-b border-border px-8 py-5 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-primary">CycleVerse Pro</h1>
          <p className="text-sm text-muted-foreground">Advanced 2D Bike Configurator</p>
        </div>
        
        <div className="flex items-center gap-3">
          <Button variant="ghost" className="text-muted-foreground hover:text-foreground">
            Clear All
          </Button>
          <Button variant="secondary" className="gap-2">
            <Save className="w-4 h-4" />
            Save Design
          </Button>
          <Button className="gap-2 bg-primary hover:bg-primary/90">
            <Download className="w-4 h-4" />
            Export Build
          </Button>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        <CategorySidebar />
        <BikeCanvas />
        <StatsSidebar />
      </div>
    </div>
  );
};

export default Configurator;
