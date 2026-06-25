import { Canvas } from "@react-three/fiber";
import { Stars } from "@react-three/drei";
import { EffectComposer, Bloom } from "@react-three/postprocessing";
import { sceneConfig } from "../config/sceneConfig";
import { Lighting } from "../components/Lighting";
import { CameraRig } from "../components/CameraRig";
import { useState } from "react";

type CameraMode = "observer" | "topDown";

export function Simulation() {

    const [cameraMode, setCameraMode] = useState<CameraMode>("observer");
    const activeCamera = sceneConfig.camera.modes[cameraMode];

  return (

    <div style={{ width: "100vw", height: "100vh" }}>

        <button onClick={() => setCameraMode(cameraMode === "observer" ? "topDown" : "observer")}
            style={{ position: "absolute", top: "10px", left: "10px", zIndex: 1, 
                width: "150px", height: "40px", backgroundColor: "#1e1e1e", color: "#fff", 
                border: "none", borderRadius: "5px", cursor: "pointer" }}
        >
            Switch Camera Mode
            </button>

      <Canvas
    
    

  camera={{
    position: activeCamera.position,
    fov: sceneConfig.camera.fov,
  }}
>
        <color attach="background" args={[sceneConfig.background]} />

        <Lighting />

        <Stars
          radius={sceneConfig.stars.radius}
          depth={sceneConfig.stars.depth}
          count={sceneConfig.stars.count}
          factor={sceneConfig.stars.factor}
          fade
        />

        <mesh position={[0, 0, 0]}>
          <sphereGeometry args={[1, 32, 32]} />
          <meshStandardMaterial color="white" emissive="white" emissiveIntensity={2} />
        </mesh>

        <CameraRig mode={cameraMode} />


//Post-Processing
        <EffectComposer>
          <Bloom
            intensity={sceneConfig.bloom.intensity}
            luminanceThreshold={sceneConfig.bloom.luminanceThreshold}
            luminanceSmoothing={sceneConfig.bloom.luminanceSmoothing}
          />
        </EffectComposer>
      </Canvas>
    </div>
  );
}