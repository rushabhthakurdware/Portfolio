import ScrollStack, { ScrollStackItem } from "./ScrollStack";
import "./Manifesto.css";

const items = [
  {
    title: "MOTION",
    sub: "THAT MATTERS",
    image: "/images/claude.webp",
  },
  {
    title: "SCALABLE",
    sub: "ARCHITECTURE",
    image: "/images/p2.webp",
  },
  {
    title: "EMOTIONAL",
    sub: "INTERFACES",
    image: "/images/p7.webp",
  },
  {
    title: "AI-DRIVEN",
    sub: "LOGIC",
    image: "/images/p10.webp",
  },
];

export default function Manifesto() {
  return (
    <section className="manifesto-section" id="manifesto">
      <div className="manifesto-heading">
        <p>The Manifesto</p>
        <h2>
          What I <span>Believe</span> In
        </h2>
      </div>

      <ScrollStack
        className="manifesto-scroll-stack"
        itemDistance={120}
        itemScale={0.04}
        itemStackDistance={35}
        stackPosition="18%"
        scaleEndPosition="8%"
        baseScale={0.82}
        rotationAmount={0}
        blurAmount={1}
      >
        {items.map((item, index) => (
          <ScrollStackItem key={index} itemClassName="manifesto-card">
            <div className="manifesto-card-image">
              <img src={item.image} alt={item.title} />
            </div>

            <div className="manifesto-card-content">
              <span>0{index + 1}</span>

              <h3>
                {item.title}
                <br />
                <em>{item.sub}</em>
              </h3>
            </div>
          </ScrollStackItem>
        ))}
      </ScrollStack>
    </section>
  );
}