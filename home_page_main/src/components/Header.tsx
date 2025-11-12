import { Button } from "@/components/ui/button";
import { Search, ShoppingCart } from "lucide-react";

const Header = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background border-b border-border">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="text-xl font-bold tracking-tight">CycleVerse</div>
          
          <nav className="hidden md:flex items-center gap-8">
            <a href="#" className="text-sm font-medium hover:text-primary transition-colors">HOME</a>
            <a href="#" className="text-sm font-medium hover:text-primary transition-colors">E-BIKES</a>
            <a href="#" onClick={() => window.open("http://localhost:8085/about", "_blank")} className="text-sm font-medium hover:text-primary transition-colors">ABOUT</a>
            <a href="#" className="text-sm font-medium hover:text-primary transition-colors">CONTACT</a>
          </nav>
          
          <div className="flex items-center gap-4">
            <Button variant="outline" className="hidden md:inline-flex">
              TEST RIDE
            </Button>
            <button className="p-2 hover:text-primary transition-colors">
              <Search className="w-5 h-5" />
            </button>
            <button className="p-2 hover:text-primary transition-colors">
              <ShoppingCart className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
