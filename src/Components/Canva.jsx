import React from "react";
import { Canvas } from "@react-three/fiber";

function Canva({ children }) {
  return <Canvas camera={{ position: [0, 0.15, 1.35] }}>{children}</Canvas>;
}

export default Canva;
