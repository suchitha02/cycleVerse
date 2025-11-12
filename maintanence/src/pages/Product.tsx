import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Store, ArrowLeft, Send, MapPin, Calendar, Shield, Home } from "lucide-react";
import { toast } from "sonner";

interface Message {
  from: "buyer" | "seller";
  text: string;
}

const Product = () => {
  const { id } = useParams();
  const [messages, setMessages] = useState<Message[]>([
    { from: "seller", text: "Hello! Is this bike still available?" },
    { from: "buyer", text: "Yes, it's available and in great condition." },
  ]);
  const [newMessage, setNewMessage] = useState("");

  const handleSendMessage = () => {
    if (!newMessage.trim()) return;
    
    setMessages([...messages, { from: "buyer", text: newMessage }]);
    setNewMessage("");
    
    // Simulate seller reply
    setTimeout(() => {
      setMessages(prev => [...prev, { 
        from: "seller", 
        text: "Let me know if you have any specific questions or want to schedule a test ride!" 
      }]);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center">
                <Store className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-primary">CycleVerse</h1>
                <p className="text-xs text-muted-foreground">Advanced Bike Marketplace</p>
              </div>
            </div>
            <div className="flex gap-2">
              <Button 
                variant="secondary" 
                size="sm" 
                className="gap-2"
                onClick={() => window.open("http://localhost:8085", "_blank")}
              >
                <Home className="w-4 h-4" />
                Home
              </Button>
              <Link to="/">
                <Button variant="secondary" size="sm" className="gap-2">
                  <ArrowLeft className="w-4 h-4" />
                  Back to Marketplace
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-12">
        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          {/* Product Image */}
          <div className="bg-card border border-border rounded-2xl overflow-hidden">
            <img 
              src="https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&w=700&q=80"
              alt="Trek FX 3 Disc 2022"
              className="w-full h-[500px] object-cover"
            />
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <h1 className="text-4xl font-black text-foreground mb-2">Trek FX 3 Disc 2022</h1>
              <p className="text-3xl font-bold text-primary mb-4">₹35,000</p>
              <div className="flex flex-wrap gap-2">
                <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium">
                  City Hybrid
                </span>
                <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium">
                  Excellent Condition
                </span>
              </div>
            </div>

            <div className="bg-secondary rounded-xl p-6 space-y-3">
              <div className="flex items-center gap-3 text-muted-foreground">
                <MapPin className="w-5 h-5 text-primary" />
                <span>Location: Bengaluru, Karnataka</span>
              </div>
              <div className="flex items-center gap-3 text-muted-foreground">
                <Calendar className="w-5 h-5 text-primary" />
                <span>Posted: October 2025</span>
              </div>
              <div className="flex items-center gap-3 text-muted-foreground">
                <Shield className="w-5 h-5 text-primary" />
                <span className="text-primary font-semibold">Verified Seller</span>
              </div>
            </div>

            <div className="bg-card border border-border rounded-xl p-6">
              <h3 className="text-lg font-bold text-foreground mb-3">Specifications</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li>• Frame: Aluminum Alloy</li>
                <li>• Gears: 24 speed</li>
                <li>• Size: M (Medium)</li>
                <li>• Disc Brakes (Front & Rear)</li>
                <li>• Colour: Matte Black</li>
                <li>• Suspension: Front Suspension</li>
              </ul>
            </div>

            <Button 
              className="w-full bg-gradient-primary hover:opacity-90 text-lg py-6"
              onClick={() => toast.success("Proceeding to purchase...")}
            >
              Buy this Bike
            </Button>

            <div className="bg-primary/5 border border-primary/20 rounded-xl p-4">
              <div className="flex items-start gap-3">
                <div className="w-12 h-12 bg-gradient-primary rounded-full flex items-center justify-center text-white font-bold text-lg">
                  AS
                </div>
                <div>
                  <p className="font-bold text-foreground">Arjun Singh</p>
                  <p className="text-sm text-muted-foreground">arjun.biker@gmail.com</p>
                  <span className="text-xs text-primary font-medium">Verified Seller</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Chat Section */}
        <div className="max-w-3xl mx-auto">
          <div className="bg-card border border-border rounded-2xl p-6">
            <h3 className="text-xl font-bold text-primary mb-4">Seller–Buyer Chat</h3>
            
            <div className="bg-secondary rounded-xl p-4 mb-4 min-h-[200px] max-h-[400px] overflow-y-auto space-y-3">
              {messages.map((msg, idx) => (
                <div key={idx} className={`flex ${msg.from === "buyer" ? "justify-end" : "justify-start"}`}>
                  <div className={`max-w-[70%] rounded-lg p-3 ${
                    msg.from === "buyer" 
                      ? "bg-primary text-white" 
                      : "bg-muted text-foreground"
                  }`}>
                    <p className="text-xs font-semibold mb-1 opacity-75">
                      {msg.from === "buyer" ? "You" : "Seller"}
                    </p>
                    <p className="text-sm">{msg.text}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex gap-2">
              <Input
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                placeholder="Type your message..."
                className="bg-secondary border-border"
              />
              <Button 
                onClick={handleSendMessage}
                className="bg-gradient-primary hover:opacity-90"
              >
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Product;
