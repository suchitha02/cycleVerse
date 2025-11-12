import { Instagram } from "lucide-react";
import insta1 from "@/assets/insta-1.jpg";
import insta2 from "@/assets/insta-2.jpg";
import insta3 from "@/assets/insta-3.jpg";
import insta4 from "@/assets/insta-4.jpg";

const InstagramSection = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 animate-fade-in">
          FOLLOW ON INSTAGRAM
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 max-w-5xl mx-auto">
          {/* Instagram Photo 1 */}
          <div className="aspect-square overflow-hidden rounded-lg group cursor-pointer animate-scale-in">
            <img
              src={insta1}
              alt="Instagram post 1"
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            />
          </div>

          {/* Instagram Photo 2 */}
          <div className="aspect-square overflow-hidden rounded-lg group cursor-pointer animate-scale-in" style={{ animationDelay: "0.1s" }}>
            <img
              src={insta2}
              alt="Instagram post 2"
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            />
          </div>

          {/* Instagram Icon Center */}
          <div className="aspect-square bg-foreground rounded-lg flex items-center justify-center animate-scale-in" style={{ animationDelay: "0.2s" }}>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:scale-110 transition-transform duration-300"
            >
              <Instagram className="w-16 h-16 text-background" />
            </a>
          </div>

          {/* Instagram Photo 3 */}
          <div className="aspect-square overflow-hidden rounded-lg group cursor-pointer animate-scale-in" style={{ animationDelay: "0.3s" }}>
            <img
              src={insta3}
              alt="Instagram post 3"
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            />
          </div>

          {/* Instagram Photo 4 */}
          <div className="aspect-square overflow-hidden rounded-lg group cursor-pointer animate-scale-in" style={{ animationDelay: "0.4s" }}>
            <img
              src={insta4}
              alt="Instagram post 4"
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default InstagramSection;
