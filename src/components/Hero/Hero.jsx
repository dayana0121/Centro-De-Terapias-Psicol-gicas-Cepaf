import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import styles from './Hero.module.css';

import heroImage from '../../assets/images/hero-uno.png';

gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
  const sectionRef = useRef(null);
  const maskRef = useRef(null);
  const imageContainerRef = useRef(null);
  const titleLineRefs = useRef([]);
  const textContentRef = useRef(null);

  useEffect(() => {
    // Custom premium easing
    const customEase = "power4.out"; // Approximate to [0.16, 1, 0.3, 1]

    // 1. Initial Reveal Timeline
    const tl = gsap.timeline({ defaults: { ease: customEase } });

    // Slide mask to the right to reveal image, while scaling image down
    tl.to(maskRef.current, {
      xPercent: 100,
      duration: 1.4,
    }, 0.2)
    .to(imageContainerRef.current, {
      scale: 1,
      duration: 1.4,
    }, 0.2);

    // Staggered text reveal (from bottom up)
    tl.to(titleLineRefs.current, {
      y: '0%',
      duration: 1.2,
      stagger: 0.1,
    }, 0.4);

    // Fade up paragraph and button
    tl.to(textContentRef.current.children, {
      y: 0,
      opacity: 1,
      duration: 1,
      stagger: 0.1,
    }, 0.8);

    // 2. Scroll Parallax
    // The image moves slightly slower than the scroll
    gsap.to(imageContainerRef.current, {
      yPercent: 15,
      ease: "none",
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top top",
        end: "bottom top",
        scrub: true,
      }
    });

    // The text moves slightly faster upwards when scrolling
    gsap.to(textContentRef.current, {
      yPercent: -20,
      ease: "none",
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top top",
        end: "bottom top",
        scrub: true,
      }
    });

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  const addToTitleRefs = (el) => {
    if (el && !titleLineRefs.current.includes(el)) {
      titleLineRefs.current.push(el);
    }
  };

  return (
    <section className={styles.hero} ref={sectionRef}>
      
      {/* Left Content */}
      <div className={styles.textContent}>
        <div className={styles.titleContainer}>
          <div className={styles.titleLine}>
            <span ref={addToTitleRefs}>No tienes que</span>
          </div>
          <div className={styles.titleLine}>
            <span ref={addToTitleRefs}>cargar con</span>
          </div>
          <div className={styles.titleLine}>
            <span ref={addToTitleRefs}>esto solo.</span>
          </div>
        </div>
        
        <div ref={textContentRef}>
          <p className={styles.paragraph}>
            Un espacio seguro y profesional para ti y tu familia en el corazón de Carabayllo.
          </p>
          <button className={styles.ctaButton}>
            <span>
              <a href="https://wa.me/51952393069" className={styles.contactBtnLink}>
              Hablemos hoy
              </a>
              </span>
          </button>
        </div>
      </div>

      {/* Right Image */}
      <div className={styles.imageWrapper}>
        <div className={styles.imageMask} ref={maskRef}></div>
        <div className={styles.imageContainer} ref={imageContainerRef}>
          <img src={heroImage} alt="Cortinas moviéndose suavemente - Santuario de Paz" className={styles.image} />
        </div>
      </div>

    </section>
  );
};

export default Hero;
