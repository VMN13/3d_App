import React from 'react';
import { Canvas } from '@react-three/fiber';
import Scene from '../scenes/Scene';

export default function MainView({ mode, sceneHook, setSelectedObject, setModalOpen }) {
  return (
    <div className="flex-1">
      <Canvas>
        <Scene mode={mode} sceneHook={sceneHook} setSelectedObject={setSelectedObject} setModalOpen={setModalOpen} />
      </Canvas>
    </div>
  );
}