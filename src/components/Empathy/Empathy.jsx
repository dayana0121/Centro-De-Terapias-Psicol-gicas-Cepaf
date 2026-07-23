import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import styles from './Empathy.module.css';
import handsImg from '../../assets/images/empathy_hands.png';

gsap.registerPlugin(ScrollTrigger);

const Empathy = () => {
  const sectionRef = useRef(null);
  const textRef = useRef(null);
  const imageARef = useRef(null);
  const imageBRef = useRef(null);
  const highlightRefs = useRef([]);

  useEffect(() => {
    // 1. Text settling in as it enters viewport
    gsap.to(textRef.current, {
      y: 0,
      opacity: 1,
      duration: 1.2,
      ease: "power4.out",
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 70%",
      }
    });

    // 2. Parallax cross effect for small images
    // Image A goes UP (slower than scroll)
    gsap.to(imageARef.current, {
      yPercent: -40,
      ease: "none",
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top bottom",
        end: "bottom top",
        scrub: true,
      }
    });

    // Image B goes DOWN
    gsap.to(imageBRef.current, {
      yPercent: 40,
      ease: "none",
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top bottom",
        end: "bottom top",
        scrub: true,
      }
    });

    // 3. Highlight words as they reach center
    highlightRefs.current.forEach((el) => {
      ScrollTrigger.create({
        trigger: el,
        start: "top center",
        onEnter: () => el.classList.add(styles.highlight),
        onLeaveBack: () => el.classList.remove(styles.highlight),
      });
    });

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  const addToHighlight = (el) => {
    if (el && !highlightRefs.current.includes(el)) {
      highlightRefs.current.push(el);
    }
  };

  return (
    <section className={styles.section} ref={sectionRef}>
      
      <div className={styles.imageWrapperA} ref={imageARef}>
        <div className={styles.imageContainer}>
          <img src={handsImg} alt="Manos entrelazadas - Apoyo" className={styles.image} />
        </div>
      </div>

      <div className={styles.textContent}>
        <p ref={textRef}>
          Entendemos por lo que estás pasando. La <span ref={addToHighlight}>ansiedad</span> que no te deja dormir, 
          la preocupación constante por tus <span ref={addToHighlight}>hijos</span>, o la desconexión 
          en tu vida de <span ref={addToHighlight}>pareja</span>. 
          No es debilidad pedir ayuda, es el primer paso hacia la calma.
        </p>
      </div>

      <div className={styles.imageWrapperB} ref={imageBRef}>
        {/* Usando placeholder por rate limit en generación de imagen */}
        <div className={styles.imageContainer}>
           <div className={styles.imagePlaceholder}></div>
        </div>
      </div>

    </section>
  );
};

export default Empathy;
