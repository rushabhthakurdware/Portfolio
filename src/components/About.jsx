import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FiCode, FiLayout, FiZap, FiLayers } from "react-icons/fi";
import "./About.css";

import Sphere from "./Sphere";
import Torus from "./Torus";
import Cube from "./Cube";
import Koratom_2 from "./Koratom_2";
import Nueral_net_1 from "./Nueral_net_1";
import Inryoku_rainbow_torus from "./Inryoku_rainbow_torus";
gsap.registerPlugin(ScrollTrigger);

const cards = [
  {
    icon: <FiCode />,
    title: "Clean Code",
    desc: "Writing scalable, maintainable code with modern architectures and best practices.",
  },
  {
    icon: <FiLayout />,
    title: "UI/UX Design",
    desc: "Crafting pixel-perfect interfaces with intuitive user experiences.",
  },
  {
    icon: <FiZap />,
    title: "Performance",
    desc: "Fast load times, smooth animations, and responsive interactions.",
  },
  {
    icon: <FiLayers />,
    title: "3D & Motion",
    desc: "Immersive 3D elements, fluid animations, and interactive visual storytelling.",
  },
];

export default function About() {
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);
  const patternsRef = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set(cardsRef.current, {
        opacity: 0,
        x: "-40vw",
        position: "absolute",
      });

      gsap.set(cardsRef.current[0], {
        opacity: 1,
        x: 0,
      });

      gsap.set(patternsRef.current, {
        opacity: 0,
        scale: 0.85,
        position: "absolute",
        inset: 0,
      });

      gsap.set(patternsRef.current[0], {
        opacity: 1,
        scale: 1,
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: `+=${cards.length * 450}`,
          scrub: 0.25,
          pin: true,
        },
      });

      cards.forEach((_, index) => {
        if (index !== 0) {
          tl.to(cardsRef.current[index - 1], {
            opacity: 0,
            x: "40vw",
            duration: 0.45,
          });

          tl.fromTo(
            cardsRef.current[index],
            {
              opacity: 0,
              x: "-40vw",
            },
            {
              opacity: 1,
              x: 0,
              duration: 0.45,
            },
            "<",
          );

          tl.to(
            patternsRef.current[index - 1],
            {
              opacity: 0,
              scale: 0.85,
              duration: 0.8,
            },
            "<",
          );

          tl.to(
            patternsRef.current[index],
            {
              opacity: 1,
              scale: 1,
              duration: 0.8,
            },
            "<",
          );
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="about-pin-section" id="about" ref={sectionRef}>
      
      <div className="about-left">
        <div className="cards-stack">
          {cards.map((card, index) => (
            <div
              className="about-reveal-card"
              key={index}
              ref={(el) => (cardsRef.current[index] = el)}
            >
              <div className="about-card-icon">{card.icon}</div>
              <h3>{card.title}</h3>
              <p>{card.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="about-right">
        <div className="pattern-scene">
          <div
            className="pattern-layer"
            ref={(el) => (patternsRef.current[0] = el)}
          >
            <Cube />
          </div>

          <div ref={(el) => (patternsRef.current[1] = el)}>
            <Nueral_net_1 />
          </div>

          <div ref={(el) => (patternsRef.current[2] = el)}>
            <Koratom_2 />
          </div>

          <div ref={(el) => (patternsRef.current[3] = el)}>
            <Inryoku_rainbow_torus />
          </div>
        </div>
      </div>
    </section>
  );
}
