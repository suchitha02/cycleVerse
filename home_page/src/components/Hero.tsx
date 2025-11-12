import { Button } from "@/components/ui/button";
import halfWheel from "@/assets/half-wheel-hero.png";

const Hero = () => {
  return (
    <section className="relative min-h-screen pt-32 pb-20 overflow-hidden bg-card">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-8 items-center">
          {/* Left Content */}
          <div className="space-y-8 animate-fade-in-left">
            <div className="space-y-2">
              <p className="text-xs uppercase tracking-widest text-muted-foreground">
                POWER, PRECISION, PRESENCE
              </p>
              <h2 className="text-7xl md:text-8xl lg:text-9xl font-black leading-none">
                <span className="text-primary">SUPER</span>
                <br />
                <span className="text-primary">RIDER</span>
              </h2>
            </div>

            <div className="space-y-4">
              <p className="text-sm leading-relaxed max-w-md">
                Light weight, Agile. Built for the
              </p>
              <p className="text-sm leading-relaxed max-w-md">
                Urban Explorer. Power, Precision,
              </p>
              <p className="text-sm leading-relaxed max-w-md">
                Presence. Discover the new era of
              </p>
              <p className="text-sm leading-relaxed max-w-md">
                performance cycling.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Button size="default" className="bg-primary hover:bg-primary/90 text-primary-foreground font-medium">
                Shop Now
              </Button>
              <Button size="default" variant="outline" className="font-medium">
                Build Your Ride
              </Button>
            </div>
          </div>

          {/* Right - Half Wheel Image (cropped to show only right side) */}
          <div className="relative overflow-hidden animate-fade-in-right">
            <div className="relative w-full h-[600px]">
              <div className="absolute -left-1/2 top-0 w-[200%] h-full flex items-center justify-start">
                <img
                  src={halfWheel}
                  alt="E-bike wheel detail"
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
