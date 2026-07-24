import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import styles from './Process.module.css';

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    num: "01",
    title: "El Primer Encuentro",
    text: "Un espacio seguro para conocernos, entender tu motivo de consulta y establecer un vínculo de confianza mutua sin juicios."
  },
  {
    num: "02",
    title: "Evaluación Comprensiva",
    text: "Profundizamos en tu historia y contexto para diseñar un plan terapéutico personalizado basado en evidencia científica."
  },
  {
    num: "03",
    title: "Acompañamiento Continuo",
    text: "Sesiones enfocadas en tu bienestar, donde adquirimos herramientas conjuntas para navegar los desafíos de manera efectiva."
  }
];

const Process = () => {
  const sectionRef = useRef(null);
  const containerRef = useRef(null);
  const titleRef = useRef(null);
  const stepRefs = useRef([]);

  useEffect(() => {
    // Reveal title
    gsap.fromTo(titleRef.current,
      { opacity: 0, y: 30 },
      {
        opacity: 1, y: 0, duration: 1, ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
        }
      }
    );

    // Pinning the section to create a horizontal scroll effect for the steps
    // or a fade-in-place effect. Let's do a vertical overlapping sticky effect.
    
    stepRefs.current.forEach((step, i) => {
      gsap.fromTo(step, 
        { opacity: 0, y: 100 },
        {
          opacity: 1, y: 0, duration: 1.5, ease: "power4.out",
          scrollTrigger: {
            trigger: step,
            start: "top 80%",
            end: "top 40%",
            scrub: 1,
          }
        }
      );
    });

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  const addToSteps = (el) => {
    if (el && !stepRefs.current.includes(el)) {
      stepRefs.current.push(el);
    }
  };

  return (
    <section className={styles.processSection} ref={sectionRef}>
      <div className={styles.stickyContainer} ref={containerRef}>
        <div className={styles.header}>
          <h2 ref={titleRef} className={styles.mainTitle}>¿Cómo te acompañamos?</h2>
        </div>

        <div className={styles.stepsContainer}>
          {steps.map((step, idx) => (
            <div key={idx} className={styles.stepBlock} ref={addToSteps}>
              <div className={styles.stepNum}>{step.num}</div>
              <div className={styles.stepContent}>
                <h3 className={styles.stepTitle}>{step.title}</h3>
                <p className={styles.stepText}>{step.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Process;
