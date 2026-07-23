import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import styles from './Team.module.css';

import teamImage from '../../assets/images/team.png';

gsap.registerPlugin(ScrollTrigger);

const Team = () => {
  const sectionRef = useRef(null);
  const textTitleRef = useRef(null);
  const textParagraphRefs = useRef([]);
  const imageWrapperRef = useRef(null);
  const imageContainerRef = useRef(null);

  useEffect(() => {
    // 1. Enter animation
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 60%",
      }
    });

    // Fade up texts
    tl.to([textTitleRef.current, ...textParagraphRefs.current], {
      y: 0,
      opacity: 1,
      duration: 1.2,
      stagger: 0.1,
      ease: "power4.out"
    });

    // Reverse scale down on image (from 1.05 to 1.0)
    gsap.to(imageContainerRef.current, {
      scale: 1,
      duration: 1.5,
      ease: "power4.out",
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 70%",
      }
    });

    // 2. Magnetic drag (Sticky delay) on the image wrapper
    // The photo resists scrolling out
    gsap.to(imageWrapperRef.current, {
      y: '20vh', // Moves down visually to counter the scroll up
      ease: "none",
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "center center",
        end: "bottom top",
        scrub: 1, // Scrub with a 1-second lag makes it feel 'magnetic' and heavy
      }
    });

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  const addToParagraphs = (el) => {
    if (el && !textParagraphRefs.current.includes(el)) {
      textParagraphRefs.current.push(el);
    }
  };

  return (
    <section className={styles.section} ref={sectionRef}>
      
      {/* Left Dark Column */}
      <div className={styles.leftHalf}>
        <div className={styles.textColumn}>
          <h2 ref={textTitleRef}>Acompañamos</h2>
          <p ref={addToParagraphs}>
            En CEPAF no encontrarás batas clínicas ni escritorios distantes. 
            Creemos que la verdadera transformación ocurre en un entorno cálido.
          </p>
          <p ref={addToParagraphs}>
            Nuestro equipo está compuesto por psicólogos profundamente empáticos, 
            dedicados a brindarte un apoyo incondicional y herramientas comprobadas 
            para cada etapa de tu vida.
          </p>
        </div>
      </div>

      {/* Right Sand Column */}
      <div className={styles.rightHalf}></div>

      {/* Center Image overlapping both sides */}
      <div className={styles.imageWrapper} ref={imageWrapperRef}>
        <div className={styles.imageContainer} ref={imageContainerRef}>
          {/* Placeholder due to rate limits. Would be a horizontal team/environment photo */}
          <img src={teamImage} alt="Equipo de trabajo" className={styles.image} />
        </div>
      </div>

    </section>
  );
};

export default Team;
