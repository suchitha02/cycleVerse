import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";

interface CustomizationPanelProps {
  frameColor: string;
  wheelColor: string;
  saddleColor: string;
  onFrameColorChange: (color: string) => void;
  onWheelColorChange: (color: string) => void;
  onSaddleColorChange: (color: string) => void;
}

const ColorOption = ({ 
  color, 
  label, 
  isSelected, 
  onClick 
}: { 
  color: string; 
  label: string; 
  isSelected: boolean; 
  onClick: () => void;
}) => (
  <button
    onClick={onClick}
    className={`group relative w-12 h-12 rounded-lg transition-all ${
      isSelected ? 'ring-2 ring-primary ring-offset-2 ring-offset-background scale-110' : 'hover:scale-105'
    }`}
    style={{ backgroundColor: color }}
  >
    <span className="sr-only">{label}</span>
    {isSelected && (
      <div className="absolute inset-0 flex items-center justify-center">
        <svg
          className="w-6 h-6 text-white drop-shadow-lg"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path d="M5 13l4 4L19 7"></path>
        </svg>
      </div>
    )}
  </button>
);

export const CustomizationPanel = ({
  frameColor,
  wheelColor,
  saddleColor,
  onFrameColorChange,
  onWheelColorChange,
  onSaddleColorChange,
}: CustomizationPanelProps) => {
  const frameColors = [
    { color: "#f0f0f0", label: "Pearl White" },
    { color: "#1a1a1a", label: "Carbon Black" },
    { color: "#e63946", label: "Racing Red" },
    { color: "#06b6d4", label: "Sky Blue" },
    { color: "#8b5cf6", label: "Electric Purple" },
    { color: "#fbbf24", label: "Gold" },
  ];

  const wheelColors = [
    { color: "#1a1a1a", label: "Carbon Black" },
    { color: "#4a4a4a", label: "Dark Gray" },
    { color: "#c0c0c0", label: "Silver" },
    { color: "#fbbf24", label: "Gold" },
  ];

  const saddleColors = [
    { color: "#1a1a1a", label: "Black" },
    { color: "#8b4513", label: "Brown Leather" },
    { color: "#e63946", label: "Red" },
    { color: "#f0f0f0", label: "White" },
  ];

  return (
    <Card className="p-6 space-y-6 bg-card/50 backdrop-blur-xl border-border/50">
      <div>
        <h2 className="text-2xl font-bold mb-2 bg-gradient-primary bg-clip-text text-transparent">
          Customize Your Bike
        </h2>
        <p className="text-sm text-muted-foreground">
          Design your perfect ride with premium components
        </p>
      </div>

      <div className="space-y-6">
        <div className="space-y-3">
          <Label className="text-base font-semibold">Frame Color</Label>
          <div className="flex flex-wrap gap-3">
            {frameColors.map(({ color, label }) => (
              <ColorOption
                key={color}
                color={color}
                label={label}
                isSelected={frameColor === color}
                onClick={() => onFrameColorChange(color)}
              />
            ))}
          </div>
        </div>

        <div className="h-px bg-border" />

        <div className="space-y-3">
          <Label className="text-base font-semibold">Wheelset</Label>
          <div className="flex flex-wrap gap-3">
            {wheelColors.map(({ color, label }) => (
              <ColorOption
                key={color}
                color={color}
                label={label}
                isSelected={wheelColor === color}
                onClick={() => onWheelColorChange(color)}
              />
            ))}
          </div>
        </div>

        <div className="h-px bg-border" />

        <div className="space-y-3">
          <Label className="text-base font-semibold">Saddle</Label>
          <div className="flex flex-wrap gap-3">
            {saddleColors.map(({ color, label }) => (
              <ColorOption
                key={color}
                color={color}
                label={label}
                isSelected={saddleColor === color}
                onClick={() => onSaddleColorChange(color)}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="pt-4 space-y-2">
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Base Price</span>
          <span className="font-semibold">$8,999</span>
        </div>
        <button className="w-full py-3 bg-gradient-primary rounded-lg font-semibold hover:opacity-90 transition-opacity shadow-glow">
          Configure Build
        </button>
      </div>
    </Card>
  );
};
