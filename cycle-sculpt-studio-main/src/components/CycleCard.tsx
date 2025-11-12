import { CycleModel } from "@/pages/Gallery";
import { Zap } from "lucide-react";

interface CycleCardProps {
  cycle: CycleModel;
  isSelected: boolean;
  onSelect: () => void;
}

export const CycleCard = ({ cycle, isSelected, onSelect }: CycleCardProps) => {
  return (
    <button
      onClick={onSelect}
      className={`
        group relative overflow-visible rounded-2xl transition-all duration-300 m-1
        ${isSelected 
          ? 'scale-105 shadow-2xl shadow-blue-500/50' 
          : 'hover:scale-105 hover:shadow-xl hover:shadow-gray-500/30'
        }
      `}
    >
      {/* Button-style Thumbnail */}
      <div className={`
        aspect-[4/3] overflow-hidden flex flex-col items-center justify-center p-4 relative
        transition-all duration-300 cursor-pointer
        ${isSelected 
          ? 'bg-gradient-to-br from-blue-600/20 to-purple-600/20 border-2 border-blue-500/50' 
          : 'bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700/50 hover:border-gray-600/70'
        }
        hover:bg-gradient-to-br hover:from-gray-700 hover:to-gray-800
        active:scale-95 active:bg-gradient-to-br active:from-gray-900 active:to-black
      `}>
        {/* Bike Name - Centered */}
        <div className="text-center flex-1 flex items-center justify-center">
          <h3 className={`
            text-sm font-semibold leading-tight transition-colors duration-300 text-center
            ${isSelected ? 'text-blue-200' : 'text-gray-200 group-hover:text-white'}
          `}>
            {cycle.name}
          </h3>
        </div>
        
        {/* Button-style decorative elements */}
        <div className={`
          absolute top-2 left-2 w-6 h-6 border-l border-t transition-colors duration-300
          ${isSelected ? 'border-blue-400/50' : 'border-gray-500/30 group-hover:border-gray-400/50'}
        `} />
        <div className={`
          absolute bottom-2 right-2 w-6 h-6 border-r border-b transition-colors duration-300
          ${isSelected ? 'border-blue-400/50' : 'border-gray-500/30 group-hover:border-gray-400/50'}
        `} />
        
        {/* Button press effect overlay */}
        <div className="absolute inset-0 bg-white/5 opacity-0 group-active:opacity-100 transition-opacity duration-150" />
      </div>

      {/* Hover overlay */}
      <div className={`
        absolute inset-0 bg-gradient-to-t from-gray-700/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300
        ${isSelected ? 'opacity-100' : ''}
      `} />



      {/* Selected indicator */}
      {isSelected && (
        <div className="absolute top-2 right-2 bg-blue-500 rounded-full p-1.5 shadow-lg animate-pulse">
          <Zap className="w-3 h-3 text-white fill-current" />
        </div>
      )}

      {/* Selection border effect */}
      <div className={`
        absolute inset-0 rounded-2xl transition-all duration-300 border-2 pointer-events-none
        ${isSelected 
          ? 'border-blue-500 shadow-lg shadow-blue-500/25' 
          : 'border-transparent group-hover:border-gray-500/50'
        }
      `} />
    </button>
  );
};
