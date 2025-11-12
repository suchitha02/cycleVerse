import whiteBike from "@/assets/white-bike-specs.png";

const SpecsSection = () => {
  const specs = [
    { label: "Torque Sensor & Gearshifter", position: "top-[15%] left-[20%]" },
    { label: "Seat Comfort Leather", position: "top-[10%] right-[25%]" },
    { label: "Rear Taillight", position: "top-[35%] right-[15%]" },
    { label: "Shimano Hydraulic Disc Brakes", position: "top-[50%] right-[28%]" },
    { label: "Star Ratchet RF Hubs", position: "bottom-[30%] left-[15%]" },
    { label: "Magnetic Riding", position: "bottom-[25%] left-[40%]" },
    { label: "Fire-Rated Cables 750Wh+", position: "bottom-[35%] right-[35%]" },
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            SPEC'D FOR PERFORMANCE
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Choose the bike that suits your lifestyle and ride in urban environment
          </p>
        </div>

        <div className="relative max-w-6xl mx-auto animate-scale-in">
          {/* Bike Image */}
          <div className="relative z-10 py-12">
            <img
              src={whiteBike}
              alt="Performance E-bike with specifications"
              className="w-full h-auto"
            />
          </div>

          {/* Spec Labels */}
          {specs.map((spec, index) => (
            <div
              key={index}
              className={`absolute ${spec.position} hidden lg:block animate-fade-in`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="relative">
                <div className="bg-card border border-primary/20 rounded-lg px-4 py-2 shadow-lg whitespace-nowrap">
                  <p className="text-xs font-medium text-primary">{spec.label}</p>
                </div>
                <div className="absolute top-1/2 -translate-y-1/2 w-8 h-px bg-primary/40" 
                     style={{ 
                       left: spec.position.includes('right') ? 'auto' : '100%',
                       right: spec.position.includes('right') ? '100%' : 'auto'
                     }} 
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SpecsSection;
