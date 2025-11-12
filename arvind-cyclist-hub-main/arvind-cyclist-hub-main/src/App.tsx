import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Configurator from "./pages/Configurator";
import FilterBikes from "./pages/FilterBikes";
import BikeCondition from "./pages/BikeCondition";
import Challenges from "./pages/Challenges";
import RiderProfile from "./pages/RiderProfile";
import Riders from "./pages/Riders";
import ChayanikaBike from "./pages/ChayanikaBike";
import EsowBike from "./pages/EsowBike";
import ChayanikaChallenges from "./pages/ChayanikaChallenges";
import EsowChallenges from "./pages/EsowChallenges";
import ChayanikaProfile from "./pages/ChayanikaProfile";
import EsowProfile from "./pages/EsowProfile";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/configurator" element={<Configurator />} />
          <Route path="/filter" element={<FilterBikes />} />
          <Route path="/riders" element={<Riders />} />
          
          {/* Arvind's routes */}
          <Route path="/bike-condition" element={<BikeCondition />} />
          <Route path="/bike-condition/arvind" element={<BikeCondition />} />
          <Route path="/challenges" element={<Challenges />} />
          <Route path="/challenges/arvind" element={<Challenges />} />
          <Route path="/profile" element={<RiderProfile />} />
          <Route path="/profile/arvind" element={<RiderProfile />} />
          
          {/* Chayanika's routes */}
          <Route path="/bike-condition/chayanika" element={<ChayanikaBike />} />
          <Route path="/challenges/chayanika" element={<ChayanikaChallenges />} />
          <Route path="/profile/chayanika" element={<ChayanikaProfile />} />
          
          {/* Esow's routes */}
          <Route path="/bike-condition/esow" element={<EsowBike />} />
          <Route path="/challenges/esow" element={<EsowChallenges />} />
          <Route path="/profile/esow" element={<EsowProfile />} />
          
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
