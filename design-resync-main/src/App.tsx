import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import Contact from "./pages/Contact";
import Chatbot from "./pages/Chatbot";
import Community from "./pages/Community";
import FAQ from "./pages/FAQ";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Subscription from "./pages/Subscription";
import TermsPrivacy from "./pages/TermsPrivacy";
import BikeFilter from "./pages/BikeFilter";
import BikeGrid from "./pages/BikeGrid";
import BikeMarketplace from "./pages/BikeMarketplace";
import BikeDetail from "./pages/BikeDetail";
import SellBike from "./pages/SellBike";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/chatbot" element={<Chatbot />} />
          <Route path="/community" element={<Community />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
        <Route path="/subscription" element={<Subscription />} />
        <Route path="/terms-privacy" element={<TermsPrivacy />} />
        <Route path="/bike-marketplace" element={<BikeMarketplace />} />
        <Route path="/bike-filter" element={<BikeFilter />} />
        <Route path="/bike-grid" element={<BikeGrid />} />
        <Route path="/bike-detail" element={<BikeDetail />} />
        <Route path="/sell-bike" element={<SellBike />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
