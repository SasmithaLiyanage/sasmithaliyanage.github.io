import { ShaderGradient, ShaderGradientCanvas } from "@shadergradient/react";

export default function Gradient() {
  return (
    <ShaderGradientCanvas pixelDensity={1.2} fov={45} style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
      <ShaderGradient type="plane" animate="on" color1="#FFFFFF" color2="#DBEAFE"
        color3="#EDE9FE" uSpeed={0.09} uStrength={3} uFrequency={4}
        cDistance={3.6} cPolarAngle={90} cameraZoom={1} />
    </ShaderGradientCanvas>
  );
}
