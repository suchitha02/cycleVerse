import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import BicycleLoader from "@/components/animations/BicycleLoader";
import { ArrowLeft } from "lucide-react";

const About = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border">
        <div className="container mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-primary">CycleVerse Pro</h1>
              <p className="text-sm text-muted-foreground">Advanced 2D Bike Configurator</p>
            </div>
            <Button 
              variant="outline" 
              className="gap-2"
              onClick={() => window.open("http://localhost:8080", "_blank")}
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Home
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-6 py-16">
        {/* Hero Section */}
        <section className="text-center mb-20">
          <h2 className="text-5xl font-bold mb-6 text-primary">About Us</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            We're passionate about creating the perfect custom bicycle for every rider.
            Our advanced 2D configurator makes it easy to design your dream bike.
          </p>
        </section>

        {/* Loading Animation */}
        <section className="mb-24">
          <Card className="p-12 bg-card border-border">
            <div className="flex flex-col items-center gap-8">
              <h3 className="text-3xl font-bold text-primary">Building Your Perfect Ride</h3>
              <BicycleLoader />
              <p className="text-center text-muted-foreground max-w-2xl">
                Our state-of-the-art configurator allows you to customize every aspect of your bicycle,
                from wheels to frame, ensuring a perfect fit for your style and needs.
              </p>
            </div>
          </Card>
        </section>

        {/* Team Section */}
        <section className="mb-24">
          <h3 className="text-4xl font-bold text-center mb-16 text-primary">Meet Our Team</h3>
          
          <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
            {/* Suchitha */}
            <Card className="p-10 bg-card border-border hover:border-primary transition-all duration-300">
              <div className="flex flex-col items-center gap-6">
                <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-primary shadow-lg">
                  <img 
                    src="/suchitha.png" 
                    alt="Suchitha"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="text-center">
                  <h4 className="text-4xl font-bold mb-2 text-primary">Suchitha</h4>
                  <p className="text-primary font-semibold mb-4 text-lg">Lead Designer</p>
                  <p className="text-muted-foreground leading-relaxed">
                    With over 8 years of experience in bicycle design, Suchitha brings creativity
                    and precision to every custom build. Her passion for cycling and eye for detail
                    ensure every bike is both beautiful and functional.
                  </p>
                </div>
              </div>
            </Card>

            {/* Shanvitha */}
            <Card className="p-10 bg-card border-border hover:border-primary transition-all duration-300">
              <div className="flex flex-col items-center gap-6">
                <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-primary shadow-lg">
                  <img 
                    src="/shanvitha.png" 
                    alt="Shanvitha"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="text-center">
                  <h4 className="text-4xl font-bold mb-2 text-primary">Shanvitha</h4>
                  <p className="text-primary font-semibold mb-4 text-lg">Technical Director</p>
                  <p className="text-muted-foreground leading-relaxed">
                    Shanvitha's engineering expertise and innovative approach to bike mechanics
                    guarantee that every custom bicycle performs at its peak. She specializes in
                    optimizing components for maximum efficiency and comfort.
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </section>

        {/* Mission Section */}
        <section className="mb-16">
          <Card className="p-12 bg-card border-border">
            <div className="max-w-4xl mx-auto">
              <h3 className="text-3xl font-bold mb-6 text-primary text-center">Our Mission</h3>
              <div className="space-y-4 text-lg text-muted-foreground">
                <p>
                  At CycleVerse Pro, we believe that every cyclist deserves a bike that's perfectly
                  tailored to their unique needs and style. Our mission is to democratize custom
                  bicycle design, making it accessible, affordable, and enjoyable for everyone.
                </p>
                <p>
                  Through our advanced 2D configurator, we've simplified the complex process of
                  bike customization. Whether you're a casual rider or a professional cyclist,
                  our platform empowers you to create the bike of your dreams with just a few clicks.
                </p>
                <p className="font-semibold text-foreground">
                  Design your perfect ride with premium components and expert craftsmanship.
                </p>
              </div>
            </div>
          </Card>
        </section>

        {/* CTA Section */}
        <section className="text-center py-12">
          <h3 className="text-3xl font-bold mb-6">Ready to Build Your Dream Bike?</h3>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Start customizing your bicycle today with our intuitive configurator
          </p>
          <Button 
            size="lg" 
            className="text-lg px-8 py-6"
            onClick={() => window.open("http://localhost:8080", "_blank")}
          >
            Start Customizing
          </Button>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border mt-20">
        <div className="container mx-auto px-6 py-8">
          <div className="text-center text-muted-foreground">
            <p>&copy; 2025 CycleVerse Pro. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default About;
