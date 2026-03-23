import { useTexture } from "@react-three/drei";
import { vertexShader, fragmentShader } from "../../lib/Shaders";

const Mesh = () => {
  const img1 = useTexture("/images/flower.jpg");

  return (
    <>
    <mesh position={[0, 0, 0]}>
  <planeGeometry args={[4, 3.5]} />
  <meshBasicMaterial map={img1}/>
</mesh>

<mesh position={[0, 0, 0.1]}>
  <planeGeometry args={[4, 3.5]} />
  <shaderMaterial
    vertexShader={vertexShader}
    fragmentShader={fragmentShader}
    uniforms={{
      uTexture: { value: img1 },
    }}
  />
</mesh>
    </>
  );
};
export default Mesh;