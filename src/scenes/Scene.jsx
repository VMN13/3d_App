import React, { useRef, useState } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, GizmoHelper, GizmoViewport } from '@react-three/drei';
import * as THREE from 'three';

function Object3D({ obj, onClick }) {
  const meshRef = useRef();

  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.01; // Анимация
    }
  });

  // Встроенные геометрии вместо GLTF
  let geometry;
  switch (obj.name.toLowerCase()) {
    case 'cube':
      geometry = <boxGeometry args={[1, 1, 1]} />;
      break;
    case 'sphere':
      geometry = <sphereGeometry args={[1, 32, 32]} />;
      break;
    case 'plane':
      geometry = <planeGeometry args={[10, 10]} />;
      break;
    default:
      geometry = <boxGeometry args={[1, 1, 1]} />;
  }

  return (
    <mesh
      ref={meshRef}
      position={obj.position}
      scale={obj.scale}
      onClick={onClick}
    >
      {geometry}
      <meshStandardMaterial color={obj.color} wireframe={obj.wireframe || false} />
    </mesh>
  );
}

export default function Scene({ mode, sceneHook, setSelectedObject, setModalOpen }) {
  const { camera, gl } = useThree();
  const [fps, setFps] = useState(0);
  const { objects, lights } = sceneHook;
  const controlsRef = useRef(); // Ref для OrbitControls

  useFrame((state) => {
    setFps(Math.round(1 / state.clock.getDelta()));
  });

  const handleClick = (obj) => {
    setSelectedObject(obj);
    setModalOpen(true);
  };

  return (
    <>
      <OrbitControls ref={controlsRef} />
      {mode === 'edit' && controlsRef.current && (
        <GizmoHelper controls={controlsRef.current} alignment="bottom-right" margin={[80, 80]}>
          <GizmoViewport axisColors={['red', 'green', 'blue']} labelColor="black" />
        </GizmoHelper>
      )}
      {objects.map((obj, i) => (
        <Object3D key={i} obj={obj} onClick={() => handleClick(obj)} />
      ))}
      {lights.map((light, i) => {
        if (!light.enabled) return null;
        switch (light.type) {
          case 'ambient':
            return <ambientLight key={i} intensity={light.intensity} color={light.color} />;
          case 'directional':
            return <directionalLight key={i} position={[10, 10, 5]} intensity={light.intensity} color={light.color} />;
          case 'point':
            return <pointLight key={i} position={[0, 0, 0]} intensity={light.intensity} color={light.color} />;
          case 'spot':
            return <spotLight key={i} position={[0, 10, 0]} angle={light.angle || Math.PI / 6} intensity={light.intensity} color={light.color} />;
          default:
            return null;
        }
      })}
    </>
  );
}