import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Facebook, Twitter, Instagram, MessageCircle } from "lucide-react";
import { toast } from "sonner";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Thank you for reaching out! Our team will contact you soon.");
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-6xl flex flex-col lg:flex-row gap-0 rounded-3xl overflow-hidden shadow-2xl">
        {/* Left Side - Image */}
        <div className="lg:w-2/5 bg-secondary/50 flex items-center justify-center p-8">
          <img
            src="/contact_us.jpg"
            alt="Bicycle workspace"
            className="w-full h-[300px] lg:h-[500px] object-cover rounded-2xl shadow-lg"
          />
        </div>

        {/* Right Side - Form */}
        <div className="lg:w-3/5 bg-card p-8 lg:p-12">
          <h1 className="text-4xl font-bold text-foreground mb-6">Contact Us</h1>
          
          <form onSubmit={handleSubmit} className="space-y-6 mb-8">
            <Input
              type="text"
              placeholder="Full Name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
              className="bg-secondary/50 border-border text-lg"
            />
            <Input
              type="email"
              placeholder="E-mail"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              required
              className="bg-secondary/50 border-border text-lg"
            />
            <Textarea
              placeholder="Message"
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              required
              className="bg-secondary/50 border-border text-lg min-h-[100px]"
            />
            <Button type="submit" className="w-full text-lg py-6">
              Contact Us
            </Button>
          </form>

          <div className="space-y-4 mb-6">
            <div>
              <p className="text-muted-foreground font-semibold">Contact</p>
              <p className="text-foreground font-bold">support@bikesindia.com</p>
            </div>
            <div>
              <p className="text-muted-foreground font-semibold">Based in</p>
              <p className="text-foreground font-bold">Bengaluru, India</p>
            </div>
          </div>

          <div className="flex gap-6">
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
              <Facebook size={28} />
            </a>
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
              <Twitter size={28} />
            </a>
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
              <Instagram size={28} />
            </a>
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
              <MessageCircle size={28} />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
