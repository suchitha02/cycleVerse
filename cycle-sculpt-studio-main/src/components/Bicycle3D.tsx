import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, PerspectiveCamera, Environment } from "@react-three/drei";
import * as THREE from "three";

interface BicycleModelProps {
  frameColor: string;
  wheelColor: string;
  saddleColor: string;
}

const BicycleModel = ({ frameColor, wheelColor, saddleColor }: BicycleModelProps) => {
  const groupRef = useRef<THREE.Group>(null);

  useFrame(() => {
    if (groupRef.current) {
      groupRef.current.rotation.y += 0.003;
    }
  });

  // Bike dimensions - KEEP WHEELS EXACTLY AS THEY ARE
  const wheelRadius = 0.35;
  const frontWheelX = 0.95;
  const rearWheelX = -0.95;
  
  // Frame geometry - realistic modern bicycle proportions
  const bottomBracketX = -0.2; // Positioned between wheels, slightly toward rear
  const bottomBracketHeight = wheelRadius + 0.25;
  const seatTubeX = bottomBracketX; // Seat tube starts at bottom bracket
  const seatTubeHeight = 0.7;
  const headTubeHeight = 0.4;
  const headTubeX = frontWheelX - 0.1; // Just behind front wheel
  const forkAngle = 0.26; // 15 degrees backward tilt

  // Wheel component - positioned at ground level
  const Wheel = ({ position }: { position: [number, number, number] }) => (
    <group position={position}>
      {/* Tire */}
      <mesh rotation={[0, 0, Math.PI / 2]}>
        <torusGeometry args={[wheelRadius, 0.04, 16, 32]} />
        <meshStandardMaterial color="#1a1a1a" roughness={0.8} />
      </mesh>
      
      {/* Rim */}
      <mesh rotation={[0, 0, Math.PI / 2]}>
        <torusGeometry args={[wheelRadius - 0.04, 0.02, 16, 32]} />
        <meshStandardMaterial color={wheelColor} metalness={0.9} roughness={0.1} />
      </mesh>
      
      {/* Hub */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.03, 0.03, 0.1, 16]} />
        <meshStandardMaterial color="#2a2a2a" metalness={0.9} roughness={0.2} />
      </mesh>
      
      {/* Spokes */}
      {Array.from({ length: 16 }).map((_, i) => {
        const angle = (i / 16) * Math.PI * 2;
        const x = Math.cos(angle) * (wheelRadius - 0.04) / 2;
        const y = Math.sin(angle) * (wheelRadius - 0.04) / 2;
        return (
          <mesh
            key={i}
            position={[x, y, 0]}
            rotation={[0, 0, angle + Math.PI / 2]}
          >
            <cylinderGeometry args={[0.002, 0.002, wheelRadius - 0.04, 8]} />
            <meshStandardMaterial color="#cccccc" metalness={0.7} roughness={0.3} />
          </mesh>
        );
      })}
    </group>
  );

  // Frame - realistic diamond frame with proper double-triangle structure
  const Frame = () => {
    // Calculate key frame junction points
    const seatTubeTopY = bottomBracketHeight + seatTubeHeight;
    
    // Head tube tilted backward - calculate top and bottom positions
    const headTubeTiltOffsetX = Math.sin(forkAngle) * (headTubeHeight / 2);
    const headTubeTiltOffsetY = Math.cos(forkAngle) * (headTubeHeight / 2);
    const headTubeBottomX = headTubeX - headTubeTiltOffsetX;
    const headTubeBottomY = bottomBracketHeight + headTubeHeight / 2 - headTubeTiltOffsetY;
    const headTubeTopX = headTubeX + headTubeTiltOffsetX;
    const headTubeTopY = bottomBracketHeight + headTubeHeight / 2 + headTubeTiltOffsetY;
    
    // MAIN TRIANGLE calculations
    // Top tube: seat tube top to head tube top
    const topTubeLength = Math.sqrt(
      Math.pow(headTubeTopX - seatTubeX, 2) + 
      Math.pow(headTubeTopY - seatTubeTopY, 2)
    );
    const topTubeAngle = Math.atan2(
      headTubeTopY - seatTubeTopY,
      headTubeTopX - seatTubeX
    );
    
    // Down tube: bottom bracket to head tube top
    const downTubeLength = Math.sqrt(
      Math.pow(headTubeTopX - bottomBracketX, 2) + 
      Math.pow(headTubeTopY - bottomBracketHeight, 2)
    );
    const downTubeAngle = Math.atan2(
      headTubeTopY - bottomBracketHeight,
      headTubeTopX - bottomBracketX
    );
    
    // REAR TRIANGLE calculations
    // Chainstay: bottom bracket to rear wheel hub
    const chainstayLength = Math.sqrt(
      Math.pow(rearWheelX - bottomBracketX, 2) + 
      Math.pow(wheelRadius - bottomBracketHeight, 2)
    );
    const chainstayAngle = Math.atan2(
      wheelRadius - bottomBracketHeight,
      rearWheelX - bottomBracketX
    );
    
    // Seatstay: seat tube top to rear wheel hub
    const seatstayLength = Math.sqrt(
      Math.pow(rearWheelX - seatTubeX, 2) + 
      Math.pow(wheelRadius - seatTubeTopY, 2)
    );
    const seatstayAngle = Math.atan2(
      wheelRadius - seatTubeTopY,
      rearWheelX - seatTubeX
    );

    return (
      <group>
        {/* SEAT TUBE - vertical rod from bottom bracket to saddle */}
        <mesh position={[seatTubeX, bottomBracketHeight + seatTubeHeight / 2, 0]}>
          <cylinderGeometry args={[0.027, 0.027, seatTubeHeight, 16]} />
          <meshStandardMaterial color={frameColor} metalness={0.8} roughness={0.2} />
        </mesh>
        
        {/* HEAD TUBE - tilted backward 15° */}
        <mesh 
          position={[headTubeX, bottomBracketHeight + headTubeHeight / 2, 0]} 
          rotation={[0, 0, forkAngle]}
        >
          <cylinderGeometry args={[0.035, 0.035, headTubeHeight, 16]} />
          <meshStandardMaterial color={frameColor} metalness={0.8} roughness={0.2} />
        </mesh>
        
        {/* TOP TUBE - upper horizontal rod (seat tube top → head tube top) */}
        <mesh 
          position={[
            (headTubeTopX + seatTubeX) / 2,
            (headTubeTopY + seatTubeTopY) / 2,
            0
          ]} 
          rotation={[0, 0, topTubeAngle]}
        >
          <cylinderGeometry args={[0.025, 0.025, topTubeLength, 16]} />
          <meshStandardMaterial color={frameColor} metalness={0.8} roughness={0.2} />
        </mesh>
        
        {/* DOWN TUBE - diagonal front rod (bottom bracket → head tube top) */}
        <mesh 
          position={[
            (headTubeTopX + bottomBracketX) / 2,
            (headTubeTopY + bottomBracketHeight) / 2,
            0
          ]} 
          rotation={[0, 0, downTubeAngle]}
        >
          <cylinderGeometry args={[0.028, 0.028, downTubeLength, 16]} />
          <meshStandardMaterial color={frameColor} metalness={0.8} roughness={0.2} />
        </mesh>
        
        {/* CHAINSTAY LEFT - lower rear triangle (bottom bracket → rear wheel hub) */}
        <mesh 
          position={[
            (bottomBracketX + rearWheelX) / 2,
            (bottomBracketHeight + wheelRadius) / 2,
            0.08
          ]} 
          rotation={[0, 0, chainstayAngle]}
        >
          <cylinderGeometry args={[0.022, 0.022, chainstayLength, 16]} />
          <meshStandardMaterial color={frameColor} metalness={0.8} roughness={0.2} />
        </mesh>
        
        {/* CHAINSTAY RIGHT */}
        <mesh 
          position={[
            (bottomBracketX + rearWheelX) / 2,
            (bottomBracketHeight + wheelRadius) / 2,
            -0.08
          ]} 
          rotation={[0, 0, chainstayAngle]}
        >
          <cylinderGeometry args={[0.022, 0.022, chainstayLength, 16]} />
          <meshStandardMaterial color={frameColor} metalness={0.8} roughness={0.2} />
        </mesh>
        
        {/* SEATSTAY LEFT - upper rear triangle (seat tube top → rear wheel hub) */}
        <mesh 
          position={[
            (seatTubeX + rearWheelX) / 2,
            (seatTubeTopY + wheelRadius) / 2,
            0.08
          ]} 
          rotation={[0, 0, seatstayAngle]}
        >
          <cylinderGeometry args={[0.02, 0.02, seatstayLength, 16]} />
          <meshStandardMaterial color={frameColor} metalness={0.8} roughness={0.2} />
        </mesh>
        
        {/* SEATSTAY RIGHT */}
        <mesh 
          position={[
            (seatTubeX + rearWheelX) / 2,
            (seatTubeTopY + wheelRadius) / 2,
            -0.08
          ]} 
          rotation={[0, 0, seatstayAngle]}
        >
          <cylinderGeometry args={[0.02, 0.02, seatstayLength, 16]} />
          <meshStandardMaterial color={frameColor} metalness={0.8} roughness={0.2} />
        </mesh>
        
        {/* BOTTOM BRACKET - visible cylinder at bottom bracket junction */}
        <mesh position={[bottomBracketX, bottomBracketHeight, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.05, 0.05, 0.18, 16]} />
          <meshStandardMaterial color="#1a1a1a" metalness={0.9} roughness={0.2} />
        </mesh>
      </group>
    );
  };

  // Fork - front fork arms from head tube to front wheel
  const Fork = () => {
    // Calculate fork starting point from head tube bottom (accounting for tilt)
    const headTubeTiltOffsetX = Math.sin(forkAngle) * (headTubeHeight / 2);
    const headTubeTiltOffsetY = Math.cos(forkAngle) * (headTubeHeight / 2);
    const headTubeBottomX = headTubeX - headTubeTiltOffsetX;
    const headTubeBottomY = bottomBracketHeight + headTubeHeight / 2 - headTubeTiltOffsetY;
    
    // Fork extends from head tube bottom to front wheel hub
    const forkLength = Math.sqrt(
      Math.pow(frontWheelX - headTubeBottomX, 2) + 
      Math.pow(wheelRadius - headTubeBottomY, 2)
    );
    const forkAngleActual = Math.atan2(
      wheelRadius - headTubeBottomY,
      frontWheelX - headTubeBottomX
    );

    return (
      <group position={[headTubeBottomX, headTubeBottomY, 0]}>
        {/* Left fork blade - symmetrical arms to front wheel */}
        <mesh 
          position={[
            (frontWheelX - headTubeBottomX) / 2,
            (wheelRadius - headTubeBottomY) / 2,
            0.08
          ]} 
          rotation={[0, 0, forkAngleActual]}
        >
          <cylinderGeometry args={[0.018, 0.018, forkLength, 16]} />
          <meshStandardMaterial color={frameColor} metalness={0.8} roughness={0.2} />
        </mesh>
        
        {/* Right fork blade */}
        <mesh 
          position={[
            (frontWheelX - headTubeBottomX) / 2,
            (wheelRadius - headTubeBottomY) / 2,
            -0.08
          ]} 
          rotation={[0, 0, forkAngleActual]}
        >
          <cylinderGeometry args={[0.018, 0.018, forkLength, 16]} />
          <meshStandardMaterial color={frameColor} metalness={0.8} roughness={0.2} />
        </mesh>
        
        {/* Fork crown - connects both blades */}
        <mesh position={[0.05, 0.05, 0]}>
          <boxGeometry args={[0.04, 0.06, 0.18]} />
          <meshStandardMaterial color={frameColor} metalness={0.8} roughness={0.2} />
        </mesh>
      </group>
    );
  };

  // Handlebars - HORIZONTAL, connected to fork stem at head tube top
  const Handlebars = () => {
    const headTubeTiltOffsetX = Math.sin(forkAngle) * (headTubeHeight / 2);
    const headTubeTiltOffsetY = Math.cos(forkAngle) * (headTubeHeight / 2);
    const headTubeTopX = headTubeX + headTubeTiltOffsetX;
    const headTubeTopY = bottomBracketHeight + headTubeHeight / 2 + headTubeTiltOffsetY;

    return (
      <group position={[headTubeTopX, headTubeTopY + 0.14, 0]}>
        {/* Stem - extends upward from head tube top */}
        <mesh position={[0, -0.07, 0]} rotation={[0, 0, 0]}>
          <cylinderGeometry args={[0.018, 0.018, 0.14, 16]} />
          <meshStandardMaterial color="#1a1a1a" metalness={0.9} roughness={0.2} />
        </mesh>
        
        {/* Handlebar center - PERFECTLY HORIZONTAL (Z-axis) */}
        <mesh rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.016, 0.016, 0.52, 16]} />
          <meshStandardMaterial color="#1a1a1a" metalness={0.9} roughness={0.2} />
        </mesh>
        
        {/* Left grip - horizontal orientation */}
        <mesh position={[0, 0, 0.23]} rotation={[0, 0, 0]}>
          <cylinderGeometry args={[0.019, 0.019, 0.13, 16]} />
          <meshStandardMaterial color="#2a2a2a" roughness={0.7} />
        </mesh>
        
        {/* Right grip - horizontal orientation */}
        <mesh position={[0, 0, -0.23]} rotation={[0, 0, 0]}>
          <cylinderGeometry args={[0.019, 0.019, 0.13, 16]} />
          <meshStandardMaterial color="#2a2a2a" roughness={0.7} />
        </mesh>
      </group>
    );
  };

  // Saddle - attached to seat tube top
  const Saddle = () => {
    const seatTubeTopY = bottomBracketHeight + seatTubeHeight;

    return (
      <group position={[seatTubeX, seatTubeTopY, 0]}>
        {/* Seat post - extends upward from seat tube */}
        <mesh position={[0, 0.28, 0]}>
          <cylinderGeometry args={[0.016, 0.016, 0.56, 16]} />
          <meshStandardMaterial color="#2a2a2a" metalness={0.9} roughness={0.2} />
        </mesh>
        
        {/* Saddle body */}
        <mesh position={[0, 0.58, 0]}>
          <boxGeometry args={[0.26, 0.045, 0.17]} />
          <meshStandardMaterial color={saddleColor} metalness={0.3} roughness={0.7} />
        </mesh>
        
        {/* Saddle rails - left */}
        <mesh position={[0.06, 0.56, 0.075]} rotation={[0, Math.PI / 2, 0]}>
          <cylinderGeometry args={[0.003, 0.003, 0.24, 8]} />
          <meshStandardMaterial color="#cccccc" metalness={0.9} roughness={0.1} />
        </mesh>
        
        {/* Saddle rails - right */}
        <mesh position={[0.06, 0.56, -0.075]} rotation={[0, Math.PI / 2, 0]}>
          <cylinderGeometry args={[0.003, 0.003, 0.24, 8]} />
          <meshStandardMaterial color="#cccccc" metalness={0.9} roughness={0.1} />
        </mesh>
      </group>
    );
  };

  // Crankset and pedals - positioned at bottom bracket
  const Crankset = () => {
    return (
      <group position={[bottomBracketX, bottomBracketHeight, 0]}>
        {/* Left crank arm */}
        <mesh position={[0, -0.09, 0.13]} rotation={[0, 0, Math.PI / 2]}>
          <boxGeometry args={[0.026, 0.19, 0.022]} />
          <meshStandardMaterial color="#1a1a1a" metalness={0.9} roughness={0.2} />
        </mesh>
        
        {/* Right crank arm */}
        <mesh position={[0, 0.09, -0.13]} rotation={[0, 0, -Math.PI / 2]}>
          <boxGeometry args={[0.026, 0.19, 0.022]} />
          <meshStandardMaterial color="#1a1a1a" metalness={0.9} roughness={0.2} />
        </mesh>
        
        {/* Left pedal */}
        <mesh position={[0, -0.19, 0.13]}>
          <boxGeometry args={[0.095, 0.028, 0.055]} />
          <meshStandardMaterial color="#2a2a2a" metalness={0.7} roughness={0.3} />
        </mesh>
        
        {/* Right pedal */}
        <mesh position={[0, 0.19, -0.13]}>
          <boxGeometry args={[0.095, 0.028, 0.055]} />
          <meshStandardMaterial color="#2a2a2a" metalness={0.7} roughness={0.3} />
        </mesh>
        
        {/* Chainring */}
        <mesh position={[0, 0, -0.15]} rotation={[0, 0, Math.PI / 2]}>
          <torusGeometry args={[0.12, 0.007, 16, 32]} />
          <meshStandardMaterial color="#1a1a1a" metalness={0.9} roughness={0.2} />
        </mesh>
        
        {/* Chain teeth detail */}
        {Array.from({ length: 36 }).map((_, i) => {
          const angle = (i / 36) * Math.PI * 2;
          return (
            <mesh
              key={i}
              position={[Math.cos(angle) * 0.127, Math.sin(angle) * 0.127, -0.15]}
              rotation={[0, 0, angle + Math.PI / 2]}
            >
              <boxGeometry args={[0.011, 0.004, 0.009]} />
              <meshStandardMaterial color="#1a1a1a" metalness={0.9} roughness={0.2} />
            </mesh>
          );
        })}
      </group>
    );
  };

  return (
    <group ref={groupRef} rotation={[0, 0, 0]}>
      <Frame />
      <Wheel position={[frontWheelX, wheelRadius, 0]} />
      <Wheel position={[rearWheelX, wheelRadius, 0]} />
      <Fork />
      <Handlebars />
      <Saddle />
      <Crankset />
    </group>
  );
};

// Standalone component with Canvas for use on Index page
export const Bicycle3D = ({ frameColor, wheelColor, saddleColor }: BicycleModelProps) => {
  return (
    <div className="w-full h-full">
      <Canvas shadows>
        <PerspectiveCamera makeDefault position={[2, 1, 2]} fov={50} />
        <OrbitControls
          enablePan={false}
          minDistance={2}
          maxDistance={5}
          minPolarAngle={Math.PI / 4}
          maxPolarAngle={Math.PI / 2}
          autoRotate
          autoRotateSpeed={0.5}
        />
        
        <ambientLight intensity={0.3} />
        <spotLight
          position={[5, 5, 5]}
          angle={0.3}
          penumbra={1}
          intensity={1.5}
          castShadow
        />
        <spotLight
          position={[-5, 3, -5]}
          angle={0.3}
          penumbra={1}
          intensity={0.8}
        />
        <pointLight position={[0, 2, 0]} intensity={0.5} color="#4a9eff" />
        
        <Environment preset="city" />
        
        <BicycleModel 
          frameColor={frameColor} 
          wheelColor={wheelColor} 
          saddleColor={saddleColor}
        />
        
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.7, 0]} receiveShadow>
          <planeGeometry args={[10, 10]} />
          <meshStandardMaterial color="#0a0a0a" metalness={0.8} roughness={0.2} />
        </mesh>
      </Canvas>
    </div>
  );
};

// Model-only component for use within existing Canvas contexts
export const BicycleModel3D = BicycleModel;
