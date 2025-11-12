import { useState } from "react";
import { Bicycle3D } from "@/components/Bicycle3D";
import { CustomizationPanel } from "@/components/CustomizationPanel";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Sparkles } from "lucide-react";

const Index = () => {
  const [frameColor, setFrameColor] = useState("#f0f0f0");
  const [wheelColor, setWheelColor] = useState("#1a1a1a");
  const [saddleColor, setSaddleColor] = useState("#1a1a1a");

  return (
    <div className="min-h-screen bg-gradient-mesh">
      <header className="border-b border-border/50 backdrop-blur-xl bg-background/50">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold tracking-tight">CycleCraft Pro</h1>
              <p className="text-sm text-muted-foreground">Premium Bike Configurator</p>
            </div>
            <div className="flex gap-2">
              <Link to="/gallery">
                <Button className="bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-600 hover:to-purple-700 text-white border-0">
                  <Sparkles className="mr-2 h-4 w-4" />
                  Gallery
                </Button>
              </Link>

            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-6 py-8">
        <div className="grid lg:grid-cols-[1fr,400px] gap-8 items-start">
          <div className="relative">
            <div className="aspect-[16/10] rounded-2xl overflow-hidden bg-card/30 backdrop-blur-xl border border-border/50 shadow-2xl">
              <Bicycle3D 
                frameColor={frameColor} 
                wheelColor={wheelColor} 
                saddleColor={saddleColor}
              />
            </div>
            <div className="mt-4 flex items-center justify-center gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                <span>Drag to rotate • Scroll to zoom</span>
              </div>
            </div>
          </div>

          <div className="lg:sticky lg:top-8">
            <CustomizationPanel
              frameColor={frameColor}
              wheelColor={wheelColor}
              saddleColor={saddleColor}
              onFrameColorChange={setFrameColor}
              onWheelColorChange={setWheelColor}
              onSaddleColorChange={setSaddleColor}
            />
          </div>
        </div>

        <div className="mt-12 grid md:grid-cols-3 gap-6">
          <div className="p-6 rounded-xl bg-card/30 backdrop-blur-xl border border-border/50">
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
              <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h3 className="font-semibold mb-2">Lightweight Carbon</h3>
            <p className="text-sm text-muted-foreground">Advanced carbon layup for optimal stiffness-to-weight ratio</p>
          </div>

          <div className="p-6 rounded-xl bg-card/30 backdrop-blur-xl border border-border/50">
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
              <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <h3 className="font-semibold mb-2">Aerodynamic Design</h3>
            <p className="text-sm text-muted-foreground">Wind-tunnel tested frame for maximum efficiency</p>
          </div>

          <div className="p-6 rounded-xl bg-card/30 backdrop-blur-xl border border-border/50">
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
              <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
              </svg>
            </div>
            <h3 className="font-semibold mb-2">Full Customization</h3>
            <p className="text-sm text-muted-foreground">Tailor every component to match your style and performance needs</p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Index;
