import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Stage } from '@react-three/drei';
import BikeModel from './BikeModel';

function Scene({ selectedParts }) {
  return (
    <Canvas shadows dpr={[1, 2]} camera={{ fov: 50 }}>
      {/* Suspense is a React feature for handling async operations like model loading */}
      <Suspense fallback={null}>
        <Stage environment="city" intensity={0.6}>
          {/* Render each selected part */}
          {Object.values(selectedParts).map(part => (
            part ? <BikeModel key={part._id} modelUrl={part.modelUrl} /> : null
          ))}
        </Stage>
      </Suspense>
      {/* OrbitControls allows 360° rotation */}
      <OrbitControls autoRotate />
    </Canvas>
  );
}

export default Scene;