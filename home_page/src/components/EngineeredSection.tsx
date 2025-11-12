import { Button } from "@/components/ui/button";
import engineeredBike from "@/assets/engineered-dark-bike.jpg";

const EngineeredSection = () => {
  return (
    <section className="relative py-32 overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={engineeredBike}
          alt="Engineered for the Ride"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/60" />
      </div>

      {/* Content */}
      <div className="relative container mx-auto px-6">
        <div className="max-w-2xl text-primary-foreground space-y-6 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold leading-tight">
            ENGINEERED FOR<br />THE RIDE
          </h2>
          <p className="text-lg leading-relaxed opacity-90">
            Elevated by technology and fortified with pride, our e-bikes are crafted to navigate urban terrain with precision and style, delivering an unforgettable riding experience.
          </p>
          <Button size="lg" variant="outline" className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-foreground">
            Learn More
          </Button>
        </div>
      </div>
    </section>
  );
};

export default EngineeredSection;
