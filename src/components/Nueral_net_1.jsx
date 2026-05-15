import React, { useRef, useMemo, useEffect } from 'react';
import { Canvas, useFrame, extend } from '@react-three/fiber';
import { OrbitControls, Effects } from '@react-three/drei';
import { UnrealBloomPass } from 'three-stdlib';
import * as THREE from 'three';

extend({ UnrealBloomPass });

const ParticleSwarm = () => {
  const meshRef = useRef();
  const count = 20000;
  const speedMult = 1;
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const target = useMemo(() => new THREE.Vector3(), []);
  const pColor = useMemo(() => new THREE.Color(), []);
  const color = pColor; // Alias for user code compatibility
  
  const positions = useMemo(() => {
     const pos = [];
     for(let i=0; i<count; i++) pos.push(new THREE.Vector3((Math.random()-0.5)*100, (Math.random()-0.5)*100, (Math.random()-0.5)*100));
     return pos;
  }, []);

  // Material & Geom
  const material = useMemo(() => new THREE.MeshBasicMaterial({ color: 0xffffff }), []);
  const geometry = useMemo(() => new THREE.TetrahedronGeometry(0.25), []);

  const PARAMS = useMemo(() => ({"scale":45,"activity":2.5,"separation":5,"complexity":8}), []);
  const addControl = (id, l, min, max, val) => {
      return PARAMS[id] !== undefined ? PARAMS[id] : val;
  };
  const setInfo = () => {};
  const annotate = () => {};

  useFrame((state) => {
    if (!meshRef.current) return;
    const time = state.clock.getElapsedTime() * speedMult;
    const THREE_LIB = THREE;

    if(material.uniforms && material.uniforms.uTime) {
         material.uniforms.uTime.value = time;
    }

    for (let i = 0; i < count; i++) {
        // USER CODE START
        const scale = addControl("scale", "Brain Scale", 10, 100, 45);
        const activity = addControl("activity", "Synaptic Activity", 0.1, 10, 2.5);
        const separation = addControl("separation", "Hemisphere Gap", 0, 20, 5);
        const complexity = addControl("complexity", "Neural Folding", 1, 15, 8);
        
        if (i === 0) {
        setInfo("Neural Network", "Visualizing millions of synaptic connections and action potentials.");
        annotate("cortex", new THREE.Vector3(0, scale + 15, 0), "Cerebral Cortex Activity");
        }
        
        const p = i / count;
        const goldenRatio = 1.61803398875;
        const cosVal = Math.max(-1.0, Math.min(1.0, 1.0 - 2.0 * p));
        const theta = Math.acos(cosVal);
        const phi = 2.0 * Math.PI * i / goldenRatio;
        
        const fold = 0.75 + 0.25 * Math.sin(theta * complexity) * Math.cos(phi * complexity + time * 0.2);
        const radius = scale * fold;
        
        let x = radius * Math.sin(theta) * Math.cos(phi);
        let y = radius * Math.sin(theta) * Math.sin(phi);
        let z = radius * Math.cos(theta);
        
        x += (x >= 0 ? 1 : -1) * separation;
        
        const isTract = (i % 60 === 0) ? 1.0 : 0.0;
        x *= (1.0 - 0.85 * isTract);
        y *= (1.0 - 0.20 * isTract);
        z *= (1.0 - 0.50 * isTract);
        
        const neuronOffset = Math.sin(i * 12.9898 + i * 78.233) * 43758.5453;
        const firingPhase = neuronOffset + time * activity;
        const spike = Math.pow(Math.max(0.0, Math.sin(firingPhase)), 40);
        
        const wave = (Math.sin(y * 0.1 - time * 1.5) + 1.0) * 0.5;
        
        const jiggle = 0.3 * (1.0 - isTract);
        const jX = Math.sin(time * 5.0 + i) * jiggle;
        const jY = Math.cos(time * 6.2 + i * 2.0) * jiggle;
        const jZ = Math.sin(time * 4.1 - i) * jiggle;
        
        target.set(x + jX, y + jY, z + jZ);
        
        const baseHue = 0.65 + p * 0.15;
        const currentHue = baseHue - spike * 0.15 - isTract * 0.1;
        const saturation = 0.7 + wave * 0.3;
        const lightness = Math.max(0.0, Math.min(1.0, (isTract * 0.1) + 0.15 + (wave * 0.15) + (spike * 0.7)));
        
        color.setHSL(currentHue, saturation, lightness);
        // USER CODE END

        positions[i].lerp(target, 0.1);
        dummy.position.copy(positions[i]);
        dummy.updateMatrix();
        meshRef.current.setMatrixAt(i, dummy.matrix);
        meshRef.current.setColorAt(i, pColor);
    }
    meshRef.current.instanceMatrix.needsUpdate = true;
    if (meshRef.current.instanceColor) meshRef.current.instanceColor.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[geometry, material, count]} />
  );
};

export default function App() {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        position: "absolute",
        inset: 0,
        background: "transparent",
      }}
    >
      <Canvas camera={{ position: [0, 0, 100], fov: 60 } }>
        <fog attach="fog" args={['#000000', 0.01]} />
        <ParticleSwarm />
        <OrbitControls autoRotate={true}
          
          />
        <Effects disableGamma>
            <unrealBloomPass threshold={0} strength={1.8} radius={0.4} />
        </Effects>
      </Canvas>
    </div>
  );
}