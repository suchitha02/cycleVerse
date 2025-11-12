import { useState } from "react";
import { ModelViewer } from "@/components/ModelViewer";
import { CycleCard } from "@/components/CycleCard";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Sparkles, Home } from "lucide-react";

export interface CycleModel {
  id: string;
  name: string;
  modelPath: string;
  thumbnail?: string; // Optional since we're using 3D thumbnails
  description: string;
  color: string;
}

const cycleModels: CycleModel[] = [
  {
    id: "afterburner-downhill",
    name: "Afterburner Downhill",
    modelPath: "/models/afterburner_downhill_mountainbike.glb",
    description: "Extreme downhill mountain bike for adrenaline junkies",
    color: "from-red-500 to-orange-600"
  },
  {
    id: "modern-cruiser",
    name: "Modern Cruiser",
    modelPath: "/models/bicycle%20(2).glb",
    description: "Sleek modern cruiser for city rides",
    color: "from-blue-500 to-indigo-600"
  },
  {
    id: "weekly-challenge",
    name: "Challenge Bike",
    modelPath: "/models/bicycle__sketchfabweeklychallenge2023.glb",
    description: "Award-winning design from weekly challenge",
    color: "from-slate-500 to-gray-600"
  },
  {
    id: "game-asset-bike",
    name: "Game Asset Bike",
    modelPath: "/models/bicycle_game_asset%20(1).glb",
    description: "High-quality game-ready bicycle model",
    color: "from-yellow-500 to-orange-600"
  },
  {
    id: "classic-bicycle",
    name: "Classic Bicycle",
    modelPath: "/models/bicycle1%20(1).glb",
    description: "Traditional bicycle with timeless design",
    color: "from-orange-500 to-red-600"
  },
  {
    id: "black-modern",
    name: "Black Modern Bike",
    modelPath: "/models/black_modern_bike__high_quality.glb",
    description: "High-quality modern bike in sleek black",
    color: "from-gray-700 to-black"
  },
  {
    id: "bmx-pro",
    name: "BMX Pro",
    modelPath: "/models/bmx%20(1).glb",
    description: "Professional BMX for tricks and stunts",
    color: "from-yellow-500 to-orange-600"
  },
  {
    id: "street-style",
    name: "Street Style Bike",
    modelPath: "/models/custom_streetstyle_bike_0.5.glb",
    description: "Custom street-style bike for urban riding",
    color: "from-purple-500 to-pink-600"
  },
  {
    id: "dirt-jumper",
    name: "Dirt Jumper",
    modelPath: "/models/dirt_bicycle_3d_model.glb",
    description: "Built for dirt jumps and rough terrain",
    color: "from-amber-500 to-yellow-600"
  },
  {
    id: "mountain-explorer",
    name: "Mountain Explorer",
    modelPath: "/models/mountain_bike.glb",
    description: "All-terrain mountain bike for trail adventures",
    color: "from-green-500 to-emerald-600"
  },
  {
    id: "vintage-german",
    name: "Vintage German",
    modelPath: "/models/old_german_bicycle_ww2.glb",
    description: "Historic German bicycle with classic design",
    color: "from-amber-600 to-brown-700"
  },
  {
    id: "track-bicycle",
    name: "Track Bicycle",
    modelPath: "/models/samoilov_track_bicycle.glb",
    description: "Professional track racing bicycle",
    color: "from-cyan-500 to-blue-600"
  },
  {
    id: "santa-cruz-v10",
    name: "Santa Cruz V10",
    modelPath: "/models/santa_cruz_v10_downhill_mountain_bicycle.glb",
    description: "Professional downhill racing machine",
    color: "from-purple-500 to-pink-600"
  }
];

export default function Gallery() {
  const [selectedCycle, setSelectedCycle] = useState<CycleModel>(cycleModels[0]);

  const handleCycleSelect = (cycle: CycleModel) => {
    console.log(`Selected: ${cycle.name}`);
    setSelectedCycle(cycle);
  };

  return (
    <div className="min-h-screen bg-gradient-mesh">
      <header className="border-b border-border/50 backdrop-blur-xl bg-background/50">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold tracking-tight bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">CycleCraft Pro</h1>
              <p className="text-sm text-gray-400">Premium Bike Gallery</p>
            </div>

          </div>
        </div>
      </header>

      <main className="container mx-auto px-6 py-8">
        <div className="grid lg:grid-cols-[1fr,500px] gap-8 items-start">
          <div className="relative">
            {/* Selected cycle info */}
            <div className="mb-6">
              <h2 className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent mb-2">
                {selectedCycle.name}
              </h2>
              <p className="text-gray-300">{selectedCycle.description}</p>
            </div>

            {/* 3D Model Viewer */}
            <div className="aspect-[16/10] rounded-2xl overflow-hidden bg-card/30 backdrop-blur-xl border border-border/50 shadow-2xl">
              <ModelViewer modelPath={selectedCycle.modelPath} cycleColor={selectedCycle.color} />
            </div>
            
            <div className="mt-4 flex items-center justify-center gap-4 text-sm text-gray-400">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-gradient-to-r from-cyan-400 to-purple-500 animate-pulse" />
                <span>Drag to rotate • Scroll to zoom</span>
              </div>
            </div>
          </div>

          <div className="lg:sticky lg:top-8">
            <div className="p-6 rounded-xl bg-card/30 backdrop-blur-xl border border-border/50">
              <h3 className="text-lg font-semibold mb-4 bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">Browse Collection</h3>
              
              <div className="grid grid-cols-3 gap-4 max-h-[600px] overflow-y-auto p-2">
                {cycleModels.map((cycle) => (
                  <CycleCard
                    key={cycle.id}
                    cycle={cycle}
                    isSelected={selectedCycle.id === cycle.id}
                    onSelect={() => handleCycleSelect(cycle)}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>


      </main>
    </div>
  );
}
