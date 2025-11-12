import { Suspense, useEffect } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, PerspectiveCamera, Environment, useGLTF, Html } from "@react-three/drei";
import { BicycleModel3D } from "./Bicycle3D";

interface ModelViewerProps {
  modelPath: string;
  cycleColor: string;
}

// Fallback component while model loads
const LoadingFallback = () => (
  <Html center>
    <div className="flex flex-col items-center gap-3 bg-slate-900/90 px-8 py-6 rounded-xl border border-cyan-500/30 backdrop-blur-sm">
      <div className="w-12 h-12 border-4 border-cyan-500 border-t-transparent rounded-full animate-spin" />
      <p className="text-cyan-300 font-medium">Loading 3D Model...</p>
    </div>
  </Html>
);



// GLB Model component with proper async handling
function GLBModel({ path }: { path: string }) {
  console.log("GLBModel component rendering with path:", path);
  
  // Load the GLB file using useGLTF (works within Suspense boundary)
  const gltf = useGLTF(path);
  console.log("GLBModel: GLTF loaded for", path, gltf);
  
  if (gltf && gltf.scene) {
    // Dynamic scaling based on model type - optimized for new GLB files
    const getModelScale = (modelPath: string) => {
      if (modelPath.includes("old_german_bicycle_ww2")) return 0.15;
      if (modelPath.includes("afterburner_downhill_mountainbike")) return 0.6;
      if (modelPath.includes("bicycle%20(2)")) return 0.8; // New modern cruiser
      if (modelPath.includes("bicycle__sketchfabweeklychallenge2023")) return 0.7; // New challenge bike
      if (modelPath.includes("bicycle_game_asset%20(1)")) return 0.8; // New game asset
      if (modelPath.includes("bicycle1%20(1)")) return 0.7; // New classic bicycle
      if (modelPath.includes("black_modern_bike__high_quality")) return 0.6; // New black modern
      if (modelPath.includes("bmx%20(1)")) return 0.5;
      if (modelPath.includes("custom_streetstyle_bike_0.5")) return 0.8; // New street style
      if (modelPath.includes("dirt_bicycle_3d_model")) return 0.7;
      if (modelPath.includes("mountain_bike")) return 0.6;
      if (modelPath.includes("mtb_mongoose_tyax")) return 0.4; // Smaller mongoose MTB
      if (modelPath.includes("samoilov_track_bicycle")) return 0.7; // New track bicycle
      if (modelPath.includes("santa_cruz_v10_downhill_mountain_bicycle")) return 0.5;
      return 0.8; // Default
    };

    const getModelPosition = (modelPath: string): [number, number, number] => {
      if (modelPath.includes("old_german_bicycle_ww2")) return [0, -0.5, 0];
      if (modelPath.includes("afterburner_downhill_mountainbike")) return [0, -0.3, 0];
      if (modelPath.includes("bicycle%20(2)")) return [0, -0.3, 0]; // New modern cruiser
      if (modelPath.includes("bicycle__sketchfabweeklychallenge2023")) return [0, -0.3, 0]; // New challenge bike
      if (modelPath.includes("bicycle_game_asset%20(1)")) return [0, -0.3, 0]; // New game asset
      if (modelPath.includes("bicycle1%20(1)")) return [0, -0.3, 0]; // New classic bicycle
      if (modelPath.includes("black_modern_bike__high_quality")) return [0, -0.3, 0]; // New black modern
      if (modelPath.includes("bmx%20(1)")) return [0, -0.3, 0];
      if (modelPath.includes("custom_streetstyle_bike_0.5")) return [0, -0.3, 0]; // New street style
      if (modelPath.includes("dirt_bicycle_3d_model")) return [0, -0.25, 0];
      if (modelPath.includes("mountain_bike")) return [0, -0.3, 0];
      if (modelPath.includes("mtb_mongoose_tyax")) return [0, -0.4, 0]; // Lower mongoose MTB
      if (modelPath.includes("samoilov_track_bicycle")) return [0, -0.3, 0]; // New track bicycle
      if (modelPath.includes("santa_cruz_v10_downhill_mountain_bicycle")) return [0, -0.25, 0];
      return [0, -0.3, 0]; // Default
    };

    const scale = getModelScale(path);
    const position = getModelPosition(path);
    
    console.log("GLBModel: Rendering scene with scale:", scale, "position:", position);
    return <primitive object={gltf.scene} scale={scale} position={position} />;
  }
  
  // Fallback to custom bicycle if no scene found
  console.log("GLBModel: No scene found, using fallback for:", path);
  return (
    <BicycleModel3D 
      frameColor="#00ffff" 
      wheelColor="#ff00ff" 
      saddleColor="#ffffff" 
    />
  );

  // Dynamic scaling based on model type
  const getModelScale = (modelPath: string) => {
    if (modelPath.includes("old_german_bicycle_ww2")) return 0.3;
    if (modelPath.includes("afterburner_downhill_mountainbike")) return 1.2;
    if (modelPath.includes("bicycle%20(1)")) return 1.8;
    if (modelPath.includes("bicycle__fixie_-_free_download")) return 1.5;
    if (modelPath.includes("bmx%20(1)")) return 2.2;
    if (modelPath.includes("bmx.glb")) return 2;
    if (modelPath.includes("btwin_triban_100_road_bike")) return 1.6;
    if (modelPath.includes("dirt_bicycle_3d_model")) return 1.4;
    if (modelPath.includes("mountain_bike")) return 1.3;
    if (modelPath.includes("santa_cruz_v10_downhill_mountain_bicycle")) return 1.1;
    return 1.8; // default scale
  };

  // Dynamic positioning based on model type
  const getModelPosition = (modelPath: string): [number, number, number] => {
    if (modelPath.includes("old_german_bicycle_ww2")) return [0, -0.3, 0];
    if (modelPath.includes("afterburner_downhill_mountainbike")) return [0, -0.1, 0];
    if (modelPath.includes("bicycle__fixie_-_free_download")) return [0, -0.1, 0];
    if (modelPath.includes("btwin_triban_100_road_bike")) return [0, -0.2, 0];
    if (modelPath.includes("dirt_bicycle_3d_model")) return [0, -0.15, 0];
    if (modelPath.includes("mountain_bike")) return [0, -0.1, 0];
    if (modelPath.includes("santa_cruz_v10_downhill_mountain_bicycle")) return [0, -0.05, 0];
    return [0, 0, 0]; // default position
  };

  const scale = getModelScale(path);
  const position = getModelPosition(path);

  console.log("Successfully rendering GLB scene for:", path, "with scale:", scale, "position:", position);
  return <primitive object={gltf.scene} scale={scale} position={position} />;
}

export const ModelViewer = ({ modelPath, cycleColor }: ModelViewerProps) => {
  // Preload the GLB model
  useEffect(() => {
    console.log("Attempting to preload GLB model:", modelPath);
    try {
      useGLTF.preload(modelPath);
      console.log("Preload successful for:", modelPath);
    } catch (error) {
      console.error("Preload failed for:", modelPath, error);
    }
  }, [modelPath]);

  // Extract colors from gradient string for dynamic theming
  const getThemeColor = () => {
    if (cycleColor.includes("cyan")) return "#00ffff";
    if (cycleColor.includes("green")) return "#10b981";
    if (cycleColor.includes("purple")) return "#a855f7";
    if (cycleColor.includes("violet")) return "#8b5cf6";
    if (cycleColor.includes("orange")) return "#f97316";
    if (cycleColor.includes("teal")) return "#14b8a6";
    return "#00ffff";
  };

  // Dynamic camera settings based on model - optimized for new GLB files
  const getCameraSettings = (modelPath: string) => {
    if (modelPath.includes("old_german_bicycle_ww2")) {
      return {
        position: [2.5, 1.5, 2.5] as [number, number, number],
        minDistance: 0.5,
        maxDistance: 5
      };
    }
    if (modelPath.includes("afterburner_downhill_mountainbike") || modelPath.includes("santa_cruz_v10_downhill_mountain_bicycle")) {
      return {
        position: [2.5, 1.5, 2.5] as [number, number, number],
        minDistance: 1,
        maxDistance: 5
      };
    }
    if (modelPath.includes("mountain_bike") || modelPath.includes("dirt_bicycle_3d_model") || modelPath.includes("mtb_mongoose_tyax")) {
      return {
        position: [2.5, 1.5, 2.5] as [number, number, number],
        minDistance: 1,
        maxDistance: 5
      };
    }
    if (modelPath.includes("bmx%20(1)")) {
      return {
        position: [2.5, 1.3, 2.5] as [number, number, number],
        minDistance: 1,
        maxDistance: 5
      };
    }
    // Default settings for all new models
    return {
      position: [3, 1.5, 3] as [number, number, number],
      minDistance: 1.5,
      maxDistance: 6
    };
  };

  const cameraSettings = getCameraSettings(modelPath);

  return (
    <div className="relative w-full h-[600px] rounded-3xl overflow-hidden border border-gray-700/50 bg-gradient-to-br from-gray-900 to-black shadow-2xl">
      {/* Metallic surface effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-800/20 to-transparent" />
      
      <Canvas shadows className="relative z-10">
        <PerspectiveCamera makeDefault position={cameraSettings.position} fov={50} />
        <OrbitControls
          enablePan={false}
          minDistance={cameraSettings.minDistance}
          maxDistance={cameraSettings.maxDistance}
          minPolarAngle={Math.PI / 4}
          maxPolarAngle={Math.PI / 2}
          autoRotate
          autoRotateSpeed={1}
        />
        
        {/* Lighting setup */}
        <ambientLight intensity={0.4} />
        <spotLight
          position={[5, 5, 5]}
          angle={0.3}
          penumbra={1}
          intensity={2}
          castShadow
          color={getThemeColor()}
        />
        <spotLight
          position={[-5, 3, -5]}
          angle={0.3}
          penumbra={1}
          intensity={1.5}
          color="#a855f7"
        />
        <pointLight position={[0, 3, 0]} intensity={1} color={getThemeColor()} />
        
        <Environment preset="night" />
        
        {/* Model */}
        <Suspense fallback={<LoadingFallback />}>
          <GLBModel path={modelPath} />
        </Suspense>
        
        {/* Metallic black ground plane */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.7, 0]} receiveShadow>
          <planeGeometry args={[12, 12]} />
          <meshStandardMaterial 
            color="#1a1a1a" 
            metalness={0.95} 
            roughness={0.05}
          />
        </mesh>
      </Canvas>

      {/* Corner accents */}
      <div className="absolute top-4 left-4 w-8 h-8 border-l-2 border-t-2 border-gray-500/50" />
      <div className="absolute top-4 right-4 w-8 h-8 border-r-2 border-t-2 border-gray-500/50" />
      <div className="absolute bottom-4 left-4 w-8 h-8 border-l-2 border-b-2 border-gray-500/50" />
      <div className="absolute bottom-4 right-4 w-8 h-8 border-r-2 border-b-2 border-gray-500/50" />
    </div>
  );
};
