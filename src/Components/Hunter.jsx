import React, { useRef } from "react";
import { useControls, Leva } from "leva";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, useGLTF, Environment, Center } from "@react-three/drei";

function Hunter() {
  const bikeRef = useRef(null);

  const { x, y, z, rotX, rotY, rotZ } = useControls(
    {
      x: { value: 0, min: -10, max: 10, step: 0.1 },
      y: { value: -0.45, min: -10, max: 10, step: 0.1 },
      z: { value: -0.4, min: -10, max: 10, step: 0.1 },

      rotX: { value: 0, min: -Math.PI, max: Math.PI, step: 0.01 },
      rotY: { value: 1.67, min: -Math.PI, max: Math.PI, step: 0.01 },
      rotZ: { value: -0.05, min: -Math.PI, max: Math.PI, step: 0.01 },
    },
    { hidden: true },
  );
  const { scene } = useGLTF("/Hunter/hunter350.glb");

  useFrame(() => {
    if (bikeRef.current != null) bikeRef.current.rotation.y -= 0.002;
  });

  const angle = Math.atan2(1.35, 0.15);

  return (
    <>
      <Leva hidden />
      <ambientLight intensity={1} />
      <directionalLight position={[2, 2, 2]} intensity={4} castShadow />

      <Environment preset="city" />
      <Center>
        <primitive
          ref={bikeRef}
          object={scene}
          position={[x, y, z]}
          rotation={[rotX, rotY, rotZ]}
          castShadow
          receiveShadow
        />
      </Center>
      <OrbitControls
        enableZoom={false}
        minPolarAngle={angle}
        maxPolarAngle={angle}
      />
    </>
  );
}

export default Hunter;
