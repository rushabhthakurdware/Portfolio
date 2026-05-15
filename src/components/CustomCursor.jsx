import { useEffect, useRef } from "react";
import "./CustomCursor.css";

export default function CustomCursor() {
  const dotsRef = useRef([]);

  useEffect(() => {
    const TRAIL = 18;

    const positions = Array.from({ length: TRAIL }, () => ({
      x: -100,
      y: -100,
    }));

    let mouseX = -100;
    let mouseY = -100;

    const lerp = (a, b, t) => a + (b - a) * t;

    const move = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    window.addEventListener("mousemove", move);

    let frame;

    const animate = () => {
      positions[0].x = lerp(positions[0].x, mouseX, 0.22);
      positions[0].y = lerp(positions[0].y, mouseY, 0.22);

      for (let i = 1; i < TRAIL; i++) {
        positions[i].x = lerp(
          positions[i].x,
          positions[i - 1].x,
          0.32
        );

        positions[i].y = lerp(
          positions[i].y,
          positions[i - 1].y,
          0.32
        );
      }

      dotsRef.current.forEach((dot, i) => {
        if (!dot) return;

        const ratio = 1 - i / TRAIL;

        const size = Math.max(3, 18 * ratio * ratio);

        dot.style.width = `${size}px`;
        dot.style.height = `${size}px`;

        dot.style.opacity = ratio * ratio;

        dot.style.left = `${positions[i].x}px`;
        dot.style.top = `${positions[i].y}px`;
      });

      frame = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener("mousemove", move);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <>
      {Array.from({ length: 18 }).map((_, i) => (
        <div
          key={i}
          className="cursor-dot"
          ref={(el) => (dotsRef.current[i] = el)}
        />
      ))}
    </>
  );
}