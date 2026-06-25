import { sceneConfig } from "../config/sceneConfig";

export function Lighting() {
  return (
    <>
      <ambientLight intensity={sceneConfig.lighting.ambientIntensity} />
      <pointLight
        position={[0, 0, 0]}
        intensity={sceneConfig.lighting.starLightIntensity}
      />
    </>
  );
}