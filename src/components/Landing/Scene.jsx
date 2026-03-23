import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";
import Mesh from "./Mesh";

const Scene = () => {
  return (
    <Canvas camera={{ position: [0, 0, 5] }}>
      <Suspense fallback={null}>
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} />
        <Mesh />
      </Suspense>
    </Canvas>
  );
};

export default Scene;