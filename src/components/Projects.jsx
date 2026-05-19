// import { motion } from 'framer-motion'
// import { FiExternalLink } from 'react-icons/fi'

// const projects = [
//   {
//     name: 'Sunshine',
//     tags: ['React', 'GSAP', 'UI/UX'],
//     url: '#',
//     color: '#ff6b35'
//   },
//   {
//     name: 'BOLA HMC',
//     tags: ['Next.js', 'Three.js', 'Design'],
//     url: '#',
//     color: '#4ecdc4'
//   },
//   {
//     name: 'Netify',
//     tags: ['TypeScript', 'Node.js', 'API'],
//     url: '#',
//     color: '#7b68ee'
//   },
//   {
//     name: 'ClipQuest',
//     tags: ['React', 'AI', 'Video'],
//     url: '#',
//     color: '#ff4757'
//   }
// ]

// export default function Projects() {
//   return (
//     <section className="section projects" id="work">
//       <motion.div
//         initial={{ opacity: 0, y: 30 }}
//         whileInView={{ opacity: 1, y: 0 }}
//         viewport={{ once: true, margin: '-100px' }}
//         transition={{ duration: 0.8 }}
//       >
//         <p className="section-label">The Artworks</p>
//         <h2 className="section-title">
//           Selected<br />
//           <span style={{ color: 'var(--accent)' }}>Projects</span>
//         </h2>
//       </motion.div>

//       <div className="projects-grid">
//         {projects.map((project, i) => (
//           <motion.a
//             key={i}
//             href={project.url}
//             className="project-card"
//             initial={{ opacity: 0, y: 60 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true, margin: '-80px' }}
//             transition={{ duration: 0.8, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
//           >
//             <div style={{
//               width: '100%',
//               height: '100%',
//               background: `linear-gradient(135deg, ${project.color}22 0%, ${project.color}08 50%, var(--bg-card) 100%)`,
//               display: 'flex',
//               alignItems: 'center',
//               justifyContent: 'center',
//               position: 'relative'
//             }}>
//               <span style={{
//                 fontFamily: 'var(--font-display)',
//                 fontSize: 'clamp(3rem, 6vw, 6rem)',
//                 fontWeight: 800,
//                 color: project.color,
//                 opacity: 0.12,
//                 letterSpacing: '-0.03em',
//                 position: 'absolute'
//               }}>
//                 {project.name}
//               </span>
//             </div>

//             <div className="project-overlay">
//               <span className="project-number">0{i + 1}</span>
//               <h3 className="project-name">{project.name}</h3>
//               <div className="project-tags">
//                 {project.tags.map((tag, j) => (
//                   <span key={j} className="project-tag">{tag}</span>
//                 ))}
//               </div>
//               <span className="project-link">
//                 Visit Site <FiExternalLink />
//               </span>
//             </div>
//           </motion.a>
//         ))}
//       </div>
//     </section>
//   )
// }
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FiExternalLink } from "react-icons/fi";
import "./Projects.css";

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    name: "STUDENT PORTAL",
    image: "/student.webp",
    tags: ["React", "GSAP", "UI/UX"],
    desc: "A dynamic student portal with engaging animations, intuitive navigation, and a modern design.",
    url: "#",
  },
  {
    name: "SMART ATTENDANCE SYSTEM",
    image: "/attendance.jpeg",
    tags: ["Next.js", "Three.js", "Design"],
    desc: "An innovative attendance system leveraging facial recognition and 3D visualization for seamless tracking.",
    url: "#",
  },
  {
    name: "CROWDSOURCING PLATFORM",
    image: "/cih.png",
    tags: ["TypeScript", "Node.js", "API"],
    desc: "A full-stack application focused on fast APIs, clean architecture, and scalability.",
    url: "#",
  },
  {
    name: "SQL SCHOLAR",
    image: "/sqlL.jpeg",
    tags: ["React", "AI", "Video"],
    desc: "An AI-powered SQL learning platform with interactive lessons, real-time feedback, and engaging content.",
    url: "#",
  },
];

export default function Projects() {
  const sectionRef = useRef(null);
  const imageRefs = useRef([]);
  const nameRefs = useRef([]);
  const infoRefs = useRef([]);
  const bgTextRefs = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set(imageRefs.current, {
        opacity: 0,
        scale: 0.9,
        y: 40,
        position: "absolute",
      });

      gsap.set(nameRefs.current, {
        opacity: 0,
        x: -120,
        position: "absolute",
      });

      gsap.set(infoRefs.current, {
        opacity: 0,
        x: 120,
        position: "absolute",
      });
      gsap.set(bgTextRefs.current, {
        opacity: 0,
        x: "-120vw",
        position: "absolute",
      });
      gsap.set(bgTextRefs.current[0], {
        opacity: 0.08,
        x: 0,
      });

      gsap.set(imageRefs.current[0], {
        opacity: 1,
        scale: 1,
        y: 0,
      });

      gsap.set(nameRefs.current[0], {
        opacity: 1,
        x: 0,
      });

      gsap.set(infoRefs.current[0], {
        opacity: 1,
        x: 0,
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: `+=${projects.length * 450}`,
          scrub: 0.25,
          pin: true,
        },
      });

      projects.forEach((_, index) => {
        if (index !== 0) {
          tl.to(
            bgTextRefs.current[index - 1],
            {
              opacity: 0,
              x: "120vw",
              duration: 0.45,
              ease: "power3.inOut",
            },
            index,
          );

          tl.fromTo(
            bgTextRefs.current[index],
            {
              opacity: 0,
              x: "-120vw",
            },
            {
              opacity: 0.08,
              x: 0,
              duration: 1.2,
              ease: "power3.inOut",
            },
            index,
          );

          tl.to(
            imageRefs.current[index - 1],
            {
              opacity: 0,
              scale: 0.9,
              y: -40,
              duration: 1.2,
            },
            index,
          );

          tl.to(
            nameRefs.current[index - 1],
            {
              opacity: 0,
              x: -120,
              duration: 1.2,
            },
            index,
          );

          tl.to(
            infoRefs.current[index - 1],
            {
              opacity: 0,
              x: 120,
              duration: 1.2,
            },
            index,
          );

          tl.to(
            imageRefs.current[index],
            {
              opacity: 1,
              scale: 1,
              y: 0,
              duration: 1.2,
            },
            index,
          );

          tl.to(
            nameRefs.current[index],
            {
              opacity: 1,
              x: 0,
              duration: 1.2,
              ease: "power3.out",
            },
            index,
          );

          tl.to(
            infoRefs.current[index],
            {
              opacity: 1,
              x: 0,
              duration: 1.2,
              ease: "power3.out",
            },
            index,
          );
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="artwork-section" id="work" ref={sectionRef}>
      <div className="bg-project-stack">
        {projects.map((_, index) => (
          <h1
            key={index}
            ref={(el) => (bgTextRefs.current[index] = el)}
            className="bg-project-text"
          >
            PROJECT #{index + 1}
          </h1>
        ))}
      </div>

      <div className="artwork-left">
        <p className="section-label">The Artworks</p>

        <div className="project-name-stack">
          {projects.map((project, index) => (
            <h2
              key={index}
              ref={(el) => (nameRefs.current[index] = el)}
              className="artwork-title"
            >
              {project.name}
            </h2>
          ))}
        </div>
      </div>

      <div className="artwork-center">
        <div className="project-image-stack">
          {projects.map((project, index) => (
            <img
              key={index}
              src={project.image}
              alt={project.name}
              ref={(el) => (imageRefs.current[index] = el)}
            />
          ))}
        </div>
      </div>

      <div className="artwork-right">
        <div className="project-info-stack">
          {projects.map((project, index) => (
            <div
              key={index}
              className="project-info"
              ref={(el) => (infoRefs.current[index] = el)}
            >
              <span className="project-count">0{index + 1}</span>

              <p>{project.desc}</p>

              <div className="project-tags">
                {project.tags.map((tag, i) => (
                  <span key={i}>{tag}</span>
                ))}
              </div>

              {/* <a href={project.url} className="project-link">
                Visit Site <FiExternalLink />
              </a> */}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
