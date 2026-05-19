// now listen in the Imagination.jsx i want to set one video as background how can i do it 
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./Imagination.css";

gsap.registerPlugin(ScrollTrigger);

const icons = [
  { src: "/images/chatgpt.webp", className: "icon" },
  { src: "/images/claude.webp", className: "icon" },
  { src: "/images/docker.webp", className: "icon" },
  { src: "/images/nextjs.webp", className: "icon" },
  { src: "/images/p1.webp", className: "icon" },
  { src: "/images/p2.webp", className: "icon" },
  { src: "/images/p6.webp", className: "icon" },
  { src: "/images/p7.webp", className: "icon" },
  { src: "/images/p10.webp", className: "icon" },
  { src: "/images/p11.webp", className: "icon" },
  { src: "/images/p12.webp", className: "icon" },
  { src: "/images/vite.webp", className: "icon" },
  { src: "/images/p13.png", className: "icon" },
  { src: "/images/p14.png", className: "icon" },

  { src: "/images/p15.png", className: "icon" },
  { src: "/images/p16.png", className: "icon" },


];

export default function Imagination() {
  const sectionRef = useRef(null);
  const frameRef = useRef(null);
  const iconsRef = useRef([]);
  const currentIcon = useRef(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        frameRef.current,
        {
          y: 180,
          scale: 0.35,
          opacity: 0,
          borderRadius: "30px",
        },
        {
          y: 0,
          scale: 1,
          opacity: 1,
          borderRadius: "8px",
          ease: "power4.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            end: "top 25%",
            scrub: 1,
          },
        }
      );

      gsap.set(iconsRef.current, {
        opacity: 0,
        visibility: "hidden",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleMouseMove = () => {
    const icon = iconsRef.current[currentIcon.current];

    if (!icon) return;

    const randomX = gsap.utils.random(12, 78);
    const randomY = gsap.utils.random(12, 72);

    gsap.killTweensOf(icon);

    gsap.set(icon, {
      left: `${randomX}%`,
      top: `${randomY}%`,
      x: 0,
      y: -160,
      rotate: gsap.utils.random(-25, 25),
      opacity: 0,
      visibility: "visible",
    });

    gsap.to(icon, {
      opacity: 1,
      y: 0,
      rotate: gsap.utils.random(-8, 8),
      duration: 1.8,
      ease: "expo.out",
    });

    gsap.to(icon, {
      opacity: 0,
      y: 120,
      rotate: gsap.utils.random(-30, 30),
      delay: 0.5,
      duration: 1.6,
      ease: "power3.inOut",
      onComplete: () => {
        gsap.set(icon, { visibility: "hidden" });
      },
    });

    currentIcon.current =
      (currentIcon.current + 1) % iconsRef.current.length;
  };

  const handleMouseLeave = () => {
    iconsRef.current.forEach((icon) => {
      gsap.to(icon, {
        opacity: 0,
        y: 100,
        duration: 0.8,
        ease: "power3.in",
        onComplete: () => {
          gsap.set(icon, { visibility: "hidden" });
        },
      });
    });
  };

  return (
    <section className="imagination-section" ref={sectionRef}>
      <h1 style={{ textAlign: "center" }}>
  <span>WANT TO KNOW MY TECHNICAL STACK</span><br />

  <span style={{ color: "#ff3b3b", display: "block", marginTop: "8px" }}>

    SEE THE TECH FALL!</span>

</h1>
      <p className="move-text">Move the mouse</p>

      <div
        className="imagination-frame"
        ref={frameRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        <div className="overlay"></div>

        {icons.map((item, index) => (
          <div
            key={index}
            className={item.className}
            ref={(el) => (iconsRef.current[index] = el)}
          >
            <img src={item.src} alt={`Icon ${index + 1}`} />
          </div>
        ))}

        
      </div>
    </section>
  );
}
// check the code