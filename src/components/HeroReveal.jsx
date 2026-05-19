import { Canvas, useFrame } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import { useRef } from "react";
import * as THREE from "three";

function Plane() {
  const mesh = useRef();

  const texture1 = useTexture("/images/motion.png");
  const texture2 = useTexture("/RC1-removebg-preview.png");

  const mouse = useRef(new THREE.Vector2(0.5, 0.5));

  useFrame(({ pointer }) => {
    mouse.current.lerp(
      new THREE.Vector2(
        (pointer.x + 1) / 2,
        (pointer.y + 1) / 2
      ),
      0.08
    );

    if (mesh.current) {
      mesh.current.material.uniforms.uMouse.value =
        mouse.current;
    }
  });

  return (
    <mesh ref={mesh}>
      <planeGeometry args={[4, 5]} />

      <shaderMaterial
        uniforms={{
          uTexture1: { value: texture1 },
          uTexture2: { value: texture2 },
          uMouse: { value: new THREE.Vector2(0.5, 0.5) },
        }}
        vertexShader={`
          varying vec2 vUv;

          void main() {
            vUv = uv;

            gl_Position =
              projectionMatrix *
              modelViewMatrix *
              vec4(position, 1.0);
          }
        `}
        fragmentShader={`
          uniform sampler2D uTexture1;
          uniform sampler2D uTexture2;
          uniform vec2 uMouse;

          varying vec2 vUv;

          void main() {

            vec4 tex1 = texture2D(uTexture1, vUv);
            vec4 tex2 = texture2D(uTexture2, vUv);

            float dist = distance(vUv, uMouse);

            float mask = smoothstep(
              0.32,
              0.0,
              dist
            );

            vec4 finalTexture = mix(tex1, tex2, mask);

            gl_FragColor = finalTexture;
          }
        `}
      />
    </mesh>
  );
}

export default function HeroReveal() {
  return (
    <div className="hero-reveal-wrapper">
<Canvas
  dpr={[1, 1.3]}
  gl={{ antialias: false, alpha: true }}
  camera={{ position: [0, 0, 5] }}
>        <Plane />
      </Canvas>
    </div>
  );
}