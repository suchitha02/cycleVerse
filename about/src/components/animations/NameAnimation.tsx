import { useEffect, useRef } from "react";
import gsap from "gsap";

interface NameAnimationProps {
  name: "shanvitha" | "suchitha";
  className?: string;
}

const NameAnimation = ({ name, className = "" }: NameAnimationProps) => {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (!svgRef.current) return;

    const tl = gsap.timeline({ repeat: -1, repeatDelay: 1 });

    // Set initial state
    gsap.set(".path", { drawSVG: "0% 0%" });
    gsap.set(svgRef.current, { autoAlpha: 1 });

    // Animate all paths
    const paths = svgRef.current.querySelectorAll(".path");
    paths.forEach((path, index) => {
      tl.to(path, {
        duration: 0.5,
        drawSVG: "100%",
        ease: "none",
      }, index * 0.15);
    });

    return () => {
      tl.kill();
    };
  }, []);

  const renderShanvitha = () => (
    <svg
      ref={svgRef}
      className={`name-logo ${className}`}
      viewBox="0 0 500 120"
      style={{ visibility: "hidden" }}
    >
      <defs>
        <linearGradient id="grad-shanvitha" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" style={{ stopColor: "hsl(var(--cyan-glow))", stopOpacity: 1 }} />
          <stop offset="100%" style={{ stopColor: "hsl(var(--purple-glow))", stopOpacity: 1 }} />
        </linearGradient>
      </defs>
      <g
        fill="none"
        stroke="url(#grad-shanvitha)"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* S */}
        <path className="path" d="M 30,40 Q 20,30 30,20 Q 50,15 60,25 Q 65,35 55,45 Q 40,50 30,60 Q 20,70 30,80" />
        {/* H */}
        <path className="path" d="M 75,20 L 75,80 M 75,50 L 105,50 M 105,20 L 105,80" />
        {/* A */}
        <path className="path" d="M 120,80 L 135,20 L 150,80 M 125,55 L 145,55" />
        {/* N */}
        <path className="path" d="M 165,80 L 165,20 L 195,80 L 195,20" />
        {/* V */}
        <path className="path" d="M 210,20 L 230,80 L 250,20" />
        {/* I */}
        <path className="path" d="M 265,20 L 265,80 M 255,20 L 275,20 M 255,80 L 275,80" />
        {/* T */}
        <path className="path" d="M 285,20 L 315,20 M 300,20 L 300,80" />
        {/* H */}
        <path className="path" d="M 330,20 L 330,80 M 330,50 L 360,50 M 360,20 L 360,80" />
        {/* A */}
        <path className="path" d="M 375,80 L 390,20 L 405,80 M 380,55 L 400,55" />
      </g>
    </svg>
  );

  const renderSuchitha = () => (
    <svg
      ref={svgRef}
      className={`name-logo ${className}`}
      viewBox="0 0 500 120"
      style={{ visibility: "hidden" }}
    >
      <defs>
        <linearGradient id="grad-suchitha" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" style={{ stopColor: "hsl(var(--purple-glow))", stopOpacity: 1 }} />
          <stop offset="100%" style={{ stopColor: "hsl(var(--cyan-glow))", stopOpacity: 1 }} />
        </linearGradient>
      </defs>
      <g
        fill="none"
        stroke="url(#grad-suchitha)"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* S */}
        <path className="path" d="M 30,40 Q 20,30 30,20 Q 50,15 60,25 Q 65,35 55,45 Q 40,50 30,60 Q 20,70 30,80" />
        {/* U */}
        <path className="path" d="M 75,20 L 75,60 Q 75,80 90,80 Q 105,80 105,60 L 105,20" />
        {/* C */}
        <path className="path" d="M 145,25 Q 120,20 120,50 Q 120,80 145,75" />
        {/* H */}
        <path className="path" d="M 160,20 L 160,80 M 160,50 L 190,50 M 190,20 L 190,80" />
        {/* I */}
        <path className="path" d="M 205,20 L 205,80 M 195,20 L 215,20 M 195,80 L 215,80" />
        {/* T */}
        <path className="path" d="M 225,20 L 255,20 M 240,20 L 240,80" />
        {/* H */}
        <path className="path" d="M 270,20 L 270,80 M 270,50 L 300,50 M 300,20 L 300,80" />
        {/* A */}
        <path className="path" d="M 315,80 L 330,20 L 345,80 M 320,55 L 340,55" />
      </g>
    </svg>
  );

  return name === "shanvitha" ? renderShanvitha() : renderSuchitha();
};

export default NameAnimation;
