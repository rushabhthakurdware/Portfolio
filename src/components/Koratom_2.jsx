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
  const material = useMemo(() => new THREE.ShaderMaterial({
    uniforms: {
        uTime: { value: 0 }
    },
    vertexShader: `
        varying vec2 vUv;
        varying vec3 vColor;
        void main() {
            vUv = uv;
            vColor = instanceColor;
            vec4 mvPosition = modelViewMatrix * instanceMatrix * vec4(position, 1.0);
            gl_Position = projectionMatrix * mvPosition;
        }
    `,
    fragmentShader: `
        varying vec2 vUv;
        varying vec3 vColor;
        uniform float uTime;
        void main() {
            float dist = distance(vUv, vec2(0.5));
            float ring = smoothstep(0.4, 0.45, dist) - smoothstep(0.45, 0.5, dist);
            float core = 1.0 - smoothstep(0.0, 0.1, dist);
            float alpha = core + ring * (0.5 + 0.5 * sin(uTime * 3.0));
            if (alpha < 0.05) discard;
            gl_FragColor = vec4(vColor, alpha); 
        }
    `,
    transparent: true,
    depthWrite: false,
    side: 2 // DoubleSide
}), []);
  const geometry = useMemo(() => new THREE.PlaneGeometry(0.8, 0.8), []);

  const PARAMS = useMemo(() => ({"speed":0.8,"radius":30,"nucleus":4,"thick":0.6}), []);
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
        const speed = addControl("speed", "Orbit Speed", 0.1, 3.0, 0.8);
        const radius = addControl("radius", "Ring Radius", 15, 60, 30);
        const nucleusSize = addControl("nucleus", "Nucleus Size", 1, 12, 4);
        const thickness = addControl("thick", "Ring Thickness", 0.1, 3.0, 0.6);
        
        const nucleusCount = Math.floor(count * 0.15);
        const ringCount = Math.floor(count * 0.75);
        const ringSize = Math.floor(ringCount / 3);
        const ambientCount = count - nucleusCount - ringCount;
        const t = time * speed;
        
        if (i < nucleusCount) {
          const golden = 2.399963;
          const theta = Math.acos(1 - 2 * (i + 0.5) / nucleusCount);
          const phi = golden * i + t * 0.3;
          const r = nucleusSize * (0.5 + 0.5 * Math.pow(Math.abs(Math.sin(t * 1.5 + i * 0.2)), 0.5));
          target.set(
            Math.sin(theta) * Math.cos(phi) * r,
            Math.sin(theta) * Math.sin(phi) * r,
            Math.cos(theta) * r
          );
          const pulse = 0.7 + 0.3 * Math.sin(t * 2.5 + i * 0.1);
          color.setRGB(0.65 * pulse, 0.35 * pulse, 1.0 * pulse);
        } else if (i < nucleusCount + ringCount) {
          const ri = i - nucleusCount;
          const ringIdx = Math.floor(ri / ringSize);
          const pi = ri - ringIdx * ringSize;
          const frac = pi / ringSize;
          const orbitSpeed = (1.0 + ringIdx * 0.3) * (ringIdx === 1 ? -1 : 1);
          const angle = frac * Math.PI * 2 + t * orbitSpeed;
          const noiseR = Math.sin(frac * 47.0 + i * 0.01) * thickness;
          const noiseY = Math.cos(frac * 31.0 + i * 0.02) * thickness * 0.5;
          const rr = radius + noiseR;
          let x = Math.cos(angle) * rr;
          let y = Math.sin(angle) * rr;
          let z = noiseY;
          const tiltX = ringIdx === 0 ? 0.44 : ringIdx === 1 ? 1.13 : 1.45;
          const tiltZ = ringIdx === 0 ? 0.17 : ringIdx === 1 ? 0.73 : -0.38;
          const cx = Math.cos(tiltX);
          const sx = Math.sin(tiltX);
          const y1 = y * cx - z * sx;
          const z1 = y * sx + z * cx;
          const cz = Math.cos(tiltZ);
          const sz = Math.sin(tiltZ);
          target.set(x * cz - y1 * sz, x * sz + y1 * cz, z1);
          const bright = 0.6 + 0.4 * Math.pow(Math.abs(Math.sin(angle * 2 + t)), 3);
          if (ringIdx === 0) {
            color.setRGB(0.49 * bright, 0.23 * bright, 0.93 * bright);
          } else if (ringIdx === 1) {
            color.setRGB(0.02 * bright, 0.71 * bright, 0.83 * bright);
          } else {
            color.setRGB(0.42 * bright, 0.30 * bright, 0.98 * bright);
          }
        } else {
          const ai = i - nucleusCount - ringCount;
          const golden = 2.399963;
          const theta = Math.acos(1 - 2 * (ai + 0.5) / ambientCount);
          const phi = golden * ai;
          const r = radius * 2.2 + Math.sin(t * 0.2 + ai * 0.03) * 8;
          target.set(
            Math.sin(theta) * Math.cos(phi) * r * 0.3,
            Math.sin(theta) * Math.sin(phi) * r * 0.3,
            Math.cos(theta) * r * 0.3
          );
          const mix = Math.sin(ai * 0.05 + t * 0.3) * 0.5 + 0.5;
          color.setRGB(
            (0.49 * (1 - mix) + 0.02 * mix) * 0.3,
            (0.23 * (1 - mix) + 0.71 * mix) * 0.3,
            (0.93 * (1 - mix) + 0.83 * mix) * 0.3
          );
        }
        
        if (i === 0) {
          setInfo("korFlow Atom", "15% nucleus, 75% rings, 10% ambient. Adjust Ring Thickness for sharper orbits.");
        }
        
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
>      <Canvas camera={{ position: [0, 0, 100], fov: 60 }}>
        <fog attach="fog" args={['#000000', 0.01]} />
        <ParticleSwarm />
        <OrbitControls autoRotate={true} />
        <Effects disableGamma>
            <unrealBloomPass threshold={0} strength={1.8} radius={0.4} />
        </Effects>
      </Canvas>
    </div>
  );
}