export const sceneConfig = {
  background: "#03040f",

  camera: {
    fov: 75,

  modes: {
    observer: {
      position: [8, 5, 12] as [number, number, number],
      target: [0, 0, 0] as [number, number, number],
    },
    topDown: {
      position: [0, 25, 0.01] as [number, number, number],
      target: [0, 0, 0] as [number, number, number],
    },
  },
},

  lighting: {
    ambientIntensity: 0.15,
    starLightIntensity: 12,
  },

  bloom: {
    intensity: 1.8,
    luminanceThreshold: 0.15,
    luminanceSmoothing: 0.25,
  },

  stars: {
    radius: 120,
    depth: 60,
    count: 5000,
    factor: 4,
  },
};