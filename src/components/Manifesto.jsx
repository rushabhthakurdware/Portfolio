import ScrollStack, { ScrollStackItem } from "./ScrollStack";
import "./Manifesto.css";

const items = [
  {
    title: "MOTION",
    sub: "THAT MATTERS",
    image: "/OIP.webp",
  },
  {
    title: "SCALABLE",
    sub: "ARCHITECTURE",
    image: "/scalable.jpg",
  },
  {
    title: "EMOTIONAL",
    sub: "INTERFACES",
    image: "/emotional.webp",
  },
  {
    title: "AI-DRIVEN",
    sub: "LOGIC",
    image: "/ai.webp",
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