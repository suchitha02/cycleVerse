import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import orangeBike from "@/assets/orange-bike-wall.jpg";
import mechanicImage from "@/assets/mechanic-warranty.jpg";
import repairImage from "@/assets/repair-service.jpg";

const CoveredSection = () => {
  return (
    <section className="py-20 bg-card">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 animate-fade-in">
          WE'VE GOT YOU COVERED
        </h2>

        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {/* Free Nationwide Delivery - Large Card */}
          <Card className="overflow-hidden group hover:shadow-xl transition-all duration-300 row-span-2">
            <div className="relative h-80">
              <img
                src={orangeBike}
                alt="Free Nationwide Delivery"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="p-8 space-y-3">
              <h3 className="text-2xl font-bold">FREE NATIONWIDE<br />DELIVERY</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Your pride and joy delivered to your doorstep
              </p>
            </div>
          </Card>

          {/* Right Column Cards */}
          <div className="space-y-8">
            {/* Lifetime Frame Warranty */}
            <Card className="overflow-hidden group hover:shadow-xl transition-all duration-300">
              <div className="flex flex-col md:flex-row">
                <div className="p-6 md:w-1/2 flex flex-col justify-center space-y-2">
                  <h3 className="text-lg font-bold">LIFETIME FRAME<br />WARRANTY</h3>
                  <p className="text-xs text-muted-foreground">
                    Confidence in the core. We back our frames for life.
                  </p>
                </div>
                <div className="md:w-1/2 h-48 overflow-hidden">
                  <img
                    src={mechanicImage}
                    alt="Lifetime Frame Warranty"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </div>
            </Card>

            {/* On-Demand Repair */}
            <Card className="overflow-hidden group hover:shadow-xl transition-all duration-300">
              <div className="flex flex-col md:flex-row">
                <div className="p-6 md:w-1/2 flex flex-col justify-center space-y-3">
                  <h3 className="text-lg font-bold">ON DEMAND REPAIR<br />ASSISTANCE</h3>
                  <p className="text-xs text-muted-foreground">
                    Access tech partner assistance for quick servicing.
                  </p>
                  <Button variant="default" size="sm" className="bg-primary hover:bg-primary/90 w-fit">
                    Get Started
                  </Button>
                </div>
                <div className="md:w-1/2 h-48 overflow-hidden">
                  <img
                    src={repairImage}
                    alt="On-Demand Repair Assistance"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CoveredSection;
