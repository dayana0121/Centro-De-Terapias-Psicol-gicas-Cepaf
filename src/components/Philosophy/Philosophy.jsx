import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import styles from './Philosophy.module.css';
import philosophyImg from '../../assets/images/terapia.png';

gsap.registerPlugin(ScrollTrigger);

const Philosophy = () => {
  const containerRef = useRef(null);
  const title1Ref = useRef(null);
  const text1Ref = useRef(null);
  const imageRef = useRef(null);
  
  const title2Ref = useRef(null);
  const valuesRef = useRef([]);

  useEffect(() => {
    // Parallax para la imagen editorial
    gsap.to(imageRef.current, {
      yPercent: 20,
      ease: "none",
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top bottom",
        end: "bottom top",
        scrub: true,
      }
    });

    // Reveal del primer título
    gsap.fromTo(title1Ref.current,
      { opacity: 0, y: 50 },
      {
        opacity: 1, y: 0, duration: 1.5, ease: "power4.out",
        scrollTrigger: {
          trigger: title1Ref.current,
          start: "top 80%",
        }
      }
    );

    gsap.fromTo(text1Ref.current,
      { opacity: 0, y: 30 },
      {
        opacity: 1, y: 0, duration: 1.5, ease: "power4.out", delay: 0.2,
        scrollTrigger: {
          trigger: title1Ref.current,
          start: "top 80%",
        }
      }
    );

    // Reveal del segundo título
    gsap.fromTo(title2Ref.current,
      { opacity: 0, y: 50 },
      {
        opacity: 1, y: 0, duration: 1.5, ease: "power4.out",
        scrollTrigger: {
          trigger: title2Ref.current,
          start: "top 75%",
        }
      }
    );

    // Animación elegante para los valores
    valuesRef.current.forEach((el, index) => {
      gsap.fromTo(el,
        { opacity: 0, x: -30, filter: "blur(10px)" },
        {
          opacity: 1, x: 0, filter: "blur(0px)", duration: 1.2, ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 85%",
          }
        }
      );
    });

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  const addToValues = (el) => {
    if (el && !valuesRef.current.includes(el)) {
      valuesRef.current.push(el);
    }
  };

  return (
    <section className={styles.philosophySection} ref={containerRef}>
      
      {/* Primera Parte: La Escucha */}
      <div className={styles.partOne}>
        <div className={styles.textContainer}>
          <h2 ref={title1Ref} className={styles.mainTitle}>
            Creemos que sanar comienza cuando alguien se siente escuchado
          </h2>
          <p ref={text1Ref} className={styles.subText}>
            En CEPAF - Terapias Psicológicas acompañamos a cada paciente desde la empatía, la evidencia científica y un tratamiento completamente personalizado.
          </p>
        </div>
        <div className={styles.imageContainer}>
          <div className={styles.imageWrapper}>
            <img ref={imageRef} src={philosophyImg} alt="Espacio de terapia" className={styles.image} />
          </div>
        </div>
      </div>

      {/* Segunda Parte: Las Personas */}
      <div className={styles.partTwo}>
        <div className={styles.valuesHeader}>
          <h2 ref={title2Ref} className={styles.mainTitleSecondary}>
            <span className={styles.strikethrough}>No tratamos pacientes.</span>
            <br />
            Acompañamos personas
          </h2>
        </div>
        <div className={styles.valuesList}>
          {['Empatía.', 'Precisión.', 'Compromiso.', 'Calidez.'].map((val, idx) => (
            <div key={idx} className={styles.valueItem} ref={addToValues}>
              {val}
            </div>
          ))}
        </div>
      </div>

    </section>
  );
};

export default Philosophy;
