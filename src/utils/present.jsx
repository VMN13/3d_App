export const presets = {
  day: {
    lights: [
      { type: 'ambient', enabled: true, intensity: 0.5, color: '#ffffff' },
      { type: 'directional', enabled: true, intensity: 1, color: '#ffffff' },
    ],
    objects: [
      { name: 'Cube', position: [0, 0, 0], scale: [1, 1, 1], color: '#ff0000', visible: true, status: 'ok', model: null },
    ],
  },
  night: {
    lights: [
      { type: 'ambient', enabled: false, intensity: 0.1, color: '#0000ff' },
      { type: 'point', enabled: true, intensity: 2, color: '#ffff00' },
    ],
    objects: [
      { name: 'Sphere', position: [2, 0, 0], scale: [1, 1, 1], color: '#00ff00', visible: true, status: 'ok', model: null },
    ],
  },
  showroom: {
    lights: [
      { type: 'spot', enabled: true, intensity: 3, color: '#ffffff', angle: Math.PI / 4 },
    ],
    objects: [
      { name: 'Plane', position: [0, -1, 0], scale: [10, 1, 10], color: '#cccccc', visible: true, status: 'ok', model: null },
    ],
  },
};