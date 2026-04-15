import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

const techStack = [
  { name: "React", definition: "INTERFACES DE ALTO RENDIMIENTO", color: "#61DAFB" },
  { name: "Next.js", definition: "ARQUITECTURA WEB ESCALABLE", color: "#FFFFFF" },
  { name: "JavaScript", definition: "LÓGICA Y DINAMISMO PURO", color: "#F7DF1E" },
  { name: "Astro", definition: "VELOCIDAD DE CARGA EXCEPCIONAL", color: "#FF5D01" },
  { name: "GSAP", definition: "EXPERIENCIAS VISUALES DE ÉLITE", color: "#88CE02" },
];

const AppleRockstarStack = () => {
  const container = useRef();

  useGSAP(() => {
    const panels = gsap.utils.toArray(".ars-panel");

    // Timeline principal para manejar la secuencia
    const mainTl = gsap.timeline({
      scrollTrigger: {
        trigger: container.current,
        start: "top top",
        end: `+=${panels.length * 100}%`, // Distancia total de scroll
        pin: true, // Bloquea el contenedor
        scrub: 1,  // Sincroniza con el scroll
      }
    });

    panels.forEach((panel, i) => {
      const title = panel.querySelector('.ars-title');
      const desc = panel.querySelector('.ars-definition');

      // Animación de ENTRADA para cada panel (excepto el primero que ya está)
      if (i !== 0) {
        mainTl.fromTo(panel, 
          { yPercent: 100 }, 
          { yPercent: 0, ease: "none" }, 
          i // Esto sincroniza el inicio de cada panel con el progreso del scroll
        );
      }

      // Animación de los TEXTOS dentro de ese panel
      mainTl.fromTo(title, 
        { scale: 0.5, opacity: 0, skewX: 20 }, 
        { scale: 1, opacity: 1, skewX: 0, ease: "power2.out" }, 
        i + 0.1 // Empieza un poco después de que el panel se mueva
      )
      .fromTo(desc, 
        { opacity: 0, y: 20 }, 
        { opacity: 1, y: 0 }, 
        i + 0.3
      );
      
      // Animación de SALIDA (opcional, estilo Apple de desvanecimiento)
      if (i < panels.length - 1) {
        mainTl.to(title, { opacity: 0, scale: 1.2, ease: "none" }, i + 0.8);
      }
    });
  }, { scope: container });

  return (
    <div ref={container} className="ars-wrapper">
      {techStack.map((tech, index) => (
        <section 
          key={index} 
          className="ars-panel" 
          style={{ zIndex: index }} // Muy importante para que no se tapen mal
        >
          <div className="ars-content">
            <span className="ars-index">0{index + 1}</span>
            <h2 className="ars-title">{tech.name}</h2>
            <p className="ars-definition">{tech.definition}</p>
          </div>
        </section>
      ))}
    </div>
  );
};

export default AppleRockstarStack;