import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import styles from './Trust.module.css';

gsap.registerPlugin(ScrollTrigger);

const Trust = () => {
  const trustRef = useRef(null);

  useEffect(() => {
    const el = trustRef.current;
    
    gsap.fromTo(el, 
      { opacity: 0, y: 30 },
      {
        opacity: 1, 
        y: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start: "top 80%",
        }
      }
    );

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  return (
    <section className={styles.trustSection}>
      <div className={styles.container} ref={trustRef}>
        <div className={styles.rating}>
          <span className={styles.star}>★</span>
          <span className={styles.star}>★</span>
          <span className={styles.star}>★</span>
          <span className={styles.star}>★</span>
          <span className={styles.star}>★</span>
          <p className={styles.ratingText}>Calificación 5.0 por nuestros pacientes</p>
        </div>
        <div className={styles.divider}></div>
        <div className={styles.credential}>
          <p>Pertenecemos a la Red de Apoyo de Derivaciones Especializadas de la <strong>PUCP</strong></p>
        </div>
      </div>
    </section>
  );
};

export default Trust;
