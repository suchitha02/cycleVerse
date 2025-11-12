import React from 'react';
import { useGLTF } from '@react-three/drei';

function BikeModel({ modelUrl }) {
  // useGLTF hook from drei makes loading GLB/GLTF models easy
  const { scene } = useGLTF(modelUrl);
  
  // The loaded model's scene is returned. We use a primitive object to render it.
  return <primitive object={scene} dispose={null} />;
}

// Preload the models for better performance
useGLTF.preload('/models/frames/carbon_frame.glb');
useGLTF.preload('/models/frames/alloy_frame.glb');
useGLTF.preload('/models/wheels/road_wheels.glb');
useGLTF.preload('/models/wheels/mtb_wheels.glb');
useGLTF.preload('/models/saddles/comfort_saddle.glb');

export default BikeModel;