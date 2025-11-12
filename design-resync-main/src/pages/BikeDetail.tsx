import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ShoppingCart, MapPin, Mail, Send, CheckCircle, User } from "lucide-react";

const BikeDetail = () => {
  const [chatMessages, setChatMessages] = useState([
    { from: "seller", msg: "Hello! Is this bike still available?" },
    { from: "you", msg: "Yes, it's available and in great condition." },
  ]);
  const [newMessage, setNewMessage] = useState("");

  const sendMessage = () => {
    if (newMessage.trim()) {
      setChatMessages([...chatMessages, { from: "you", msg: newMessage }]);
      setNewMessage("");
      
      setTimeout(() => {
        setChatMessages((prev) => [
          ...prev,
          {
            from: "seller",
            msg: "Let me know if you have any specific questions or want to schedule a test ride!",
          },
        ]);
      }, 1200);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary/20 to-accent/20 border-b border-border">
        <div className="container mx-auto px-4 py-12">
          <h1 className="text-4xl font-black text-center text-foreground">Bike Product Detail</h1>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Image */}
          <div>
            <img
              src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=700&q=60"
              alt="bike"
              className="w-full h-96 object-cover rounded-2xl shadow-2xl"
            />
          </div>

          {/* Info */}
          <Card className="p-8 bg-card">
            <h2 className="text-3xl font-bold text-primary mb-4">Trek FX 3 Disc 2022</h2>
            <p className="text-4xl font-black text-accent mb-6">₹35,000</p>

            <div className="flex flex-wrap gap-3 mb-6">
              <Badge variant="secondary" className="text-sm">Excellent Condition</Badge>
              <Badge variant="secondary" className="text-sm">City Hybrid</Badge>
              <Badge variant="secondary" className="text-sm flex items-center gap-1">
                <MapPin className="w-3 h-3" />
                Bengaluru
              </Badge>
            </div>

            <div className="space-y-3 mb-8 text-muted-foreground">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-primary" />
                <span>Frame: Aluminum Alloy</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-primary" />
                <span>Gears: 24 speed</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-primary" />
                <span>Size: M</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-primary" />
                <span>Disc Brakes</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-primary" />
                <span>Colour: Matte Black</span>
              </div>
            </div>

            <Button size="lg" className="w-full mb-6 gap-2">
              <ShoppingCart className="w-5 h-5" />
              Buy this Bike
            </Button>

            <Card className="p-6 bg-primary/10 border-primary/20">
              <div className="flex items-start gap-3">
                <User className="w-6 h-6 text-primary mt-1" />
                <div>
                  <p className="font-bold text-primary mb-1">Arjun Singh</p>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                    <Mail className="w-4 h-4" />
                    <span>arjun.biker@gmail.com</span>
                  </div>
                  <div className="flex gap-4 text-sm">
                    <span className="text-muted-foreground">Posted: Oct 2025</span>
                    <Badge variant="outline" className="border-primary text-primary">
                      Verified Seller
                    </Badge>
                  </div>
                </div>
              </div>
            </Card>
          </Card>
        </div>

        {/* Chat Section */}
        <Card className="max-w-4xl mx-auto mt-12 p-8 bg-card">
          <h3 className="text-2xl font-bold text-primary mb-6">Seller–Buyer Chat</h3>
          
          <div className="bg-secondary/20 rounded-lg p-6 mb-6 space-y-4 min-h-[200px] max-h-[400px] overflow-y-auto">
            {chatMessages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex ${msg.from === "you" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[70%] p-4 rounded-lg ${
                    msg.from === "you"
                      ? "bg-primary text-primary-foreground"
                      : "bg-accent/20 text-foreground"
                  }`}
                >
                  <p className="font-bold text-sm mb-1">
                    {msg.from === "you" ? "You" : "Seller"}
                  </p>
                  <p>{msg.msg}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="flex gap-3">
            <Input
              placeholder="Type your message..."
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && sendMessage()}
              className="bg-secondary/50"
            />
            <Button onClick={sendMessage} className="gap-2">
              <Send className="w-5 h-5" />
              Send
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default BikeDetail;
