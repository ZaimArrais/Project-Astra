import { OrbitControls } from "@react-three/drei";
import { sceneConfig } from "../config/sceneConfig";
import { useThree } from "@react-three/fiber";
import { useEffect } from "react";

type CameraRigProps = {
mode: "observer" | "topDown"
};

export function CameraRig({ mode }: CameraRigProps) {
    const activeCamera = sceneConfig.camera.modes[mode];
    const {camera} = useThree();

    useEffect(() => {
        camera.position.set(...activeCamera.position);
        camera.lookAt(...activeCamera.target);
    }, [mode, camera, activeCamera.position, activeCamera.target]);

  return (
    <OrbitControls
      target={activeCamera.target}
        enableDamping
        dampingFactor={0.05}
        enablePan={true}
        enableZoom={true}
        enableRotate={true}
        minDistance={4}
        maxDistance={80}
    />
  );
}