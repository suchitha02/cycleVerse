const Footer = () => {
  return (
    <footer className="bg-foreground text-background py-16">
      <div className="container mx-auto px-6">
        {/* Footer Navigation */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16 max-w-4xl">
          {/* About */}
          <div className="space-y-4">
            <h3 className="font-bold text-sm uppercase tracking-wider">ABOUT</h3>
            <ul className="space-y-2 text-xs opacity-80">
              <li><a href="#" className="hover:opacity-100 transition-opacity">Who We Are</a></li>
              <li><a href="#" className="hover:opacity-100 transition-opacity">Our Story</a></li>
              <li><a href="#" className="hover:opacity-100 transition-opacity">Careers</a></li>
            </ul>
          </div>

          {/* Product */}
          <div className="space-y-4">
            <h3 className="font-bold text-sm uppercase tracking-wider">PRODUCT</h3>
            <ul className="space-y-2 text-xs opacity-80">
              <li><a href="#" className="hover:opacity-100 transition-opacity">All Bikes</a></li>
              <li><a href="#" className="hover:opacity-100 transition-opacity">Accessories</a></li>
              <li><a href="#" className="hover:opacity-100 transition-opacity">Compare</a></li>
            </ul>
          </div>

          {/* Resources */}
          <div className="space-y-4">
            <h3 className="font-bold text-sm uppercase tracking-wider">RESOURCES</h3>
            <ul className="space-y-2 text-xs opacity-80">
              <li><a href="#" className="hover:opacity-100 transition-opacity">Guide</a></li>
              <li><a href="#" className="hover:opacity-100 transition-opacity">Support</a></li>
              <li><a href="#" className="hover:opacity-100 transition-opacity">FAQ</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h3 className="font-bold text-sm uppercase tracking-wider">CONTACT</h3>
            <ul className="space-y-2 text-xs opacity-80">
              <li>info@rebelride.com</li>
              <li>1-800-REBEL-01</li>
              <li>Chat with us</li>
            </ul>
          </div>
        </div>

        {/* Large Rebel Ride Logo */}
        <div className="border-t border-background/20 pt-12">
          <div className="text-center">
            <h2 className="text-6xl md:text-8xl lg:text-9xl font-black leading-none tracking-tighter">
              <span className="block">REBEL</span>
              <span className="block">RIDE</span>
            </h2>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
