import { useState, useEffect } from 'react';
import { presets } from '../utils/present';

export function useScene() {
  const [objects, setObjects] = useState([
    { name: 'Cube', position: [0, 0, 0], scale: [1, 1, 1], color: '#ff0000', visible: true, status: 'ok', model: null },
  ]);
  const [lights, setLights] = useState([
    { type: 'ambient', enabled: true, intensity: 0.5, color: '#ffffff' },
    { type: 'directional', enabled: true, intensity: 1, color: '#ffffff' },
  ]);
  const [history, setHistory] = useState([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [fps, setFps] = useState(0);
  const [zoomValue, setZoomValue] = useState(1);

  const saveToHistory = (newObjects, newLights) => {
    const state = { objects: [...newObjects], lights: [...newLights] };
    setHistory(prev => [...prev.slice(0, historyIndex + 1), state]);
    setHistoryIndex(prev => prev + 1);
  };

  const addObject = (type) => {
    const newObj = {
      name: type,
      position: [Math.random() * 5, 0, Math.random() * 5],
      scale: [1, 1, 1],
      color: '#ffffff',
      visible: true,
      status: 'ok',
      model: null,
    };
    const newObjects = [...objects, newObj];
    setObjects(newObjects);
    saveToHistory(newObjects, lights);
  };

  const updateLight = (index, updates) => {
    const newLights = [...lights];
    newLights[index] = { ...newLights[index], ...updates };
    setLights(newLights);
    saveToHistory(objects, newLights);
  };

  const toggleObject = (index) => {
    const newObjects = [...objects];
    newObjects[index].visible = !newObjects[index].visible;
    setObjects(newObjects);
    saveToHistory(newObjects, lights);
  };

  const rotateObject = (angle) => {
    const newObjects = [...objects];
    if (newObjects[0]) newObjects[0].rotation = [0, angle * Math.PI / 180, 0];
    setObjects(newObjects);
    saveToHistory(newObjects, lights);
  };

  const zoom = (value) => {
    setZoomValue(value);
  };

  const changeColor = (color) => {
    const newObjects = [...objects];
    if (newObjects[0]) newObjects[0].color = color;
    setObjects(newObjects);
    saveToHistory(newObjects, lights);
  };

  const toggleWireframe = (enabled) => {
    console.log('Wireframe:', enabled);
  };

  const undo = () => {
    if (historyIndex > 0) {
      setHistoryIndex(historyIndex - 1);
      const prevState = history[historyIndex - 1];
      setObjects(prevState.objects);
      setLights(prevState.lights);
    }
  };

  const redo = () => {
    if (historyIndex < history.length - 1) {
      setHistoryIndex(historyIndex + 1);
      const nextState = history[historyIndex + 1];
      setObjects(nextState.objects);
      setLights(nextState.lights);
    }
  };

  const applyPreset = (presetName) => {
    const preset = presets[presetName];
    if (preset) {
      setLights(preset.lights);
      setObjects(preset.objects);
      saveToHistory(preset.objects, preset.lights);
    }
  };

  const saveScene = () => {
    const sceneData = { objects, lights };
    localStorage.setItem('scene', JSON.stringify(sceneData));
  };

  const loadScene = () => {
    try {
      const saved = localStorage.getItem('scene');
      if (saved) {
        const data = JSON.parse(saved);
        setObjects(data.objects || []);
        setLights(data.lights || []);
        saveToHistory(data.objects || [], data.lights || []);
      }
    } catch (error) {
      console.error('Error loading scene:', error);
    }
  };

  useEffect(() => {
    loadScene();
  }, []);

  return {
    objects,
    lights,
    fps,
    zoomValue,
    addObject,
    updateLight,
    toggleObject,
    rotateObject,
    zoom,
    changeColor,
    toggleWireframe,
    undo,
    redo,
    applyPreset,
    saveScene,
    loadScene,
  };
}