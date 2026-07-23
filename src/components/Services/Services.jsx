import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import styles from './Services.module.css';

import infantil from '../../assets/images/infantil.png';
import adolescente from '../../assets/images/adolescente.png';
import adulto from '../../assets/images/adultos.png';
import pareja from '../../assets/images/pareja.png';
import familia from '../../assets/images/familia.png';
import lenguaje from '../../assets/images/lenguaje.png';

gsap.registerPlugin(ScrollTrigger);

const servicesData = [
  { id: 'infantil', title: 'Infantil', background: infantil },
  { id: 'adolescentes', title: 'Adolescentes', background: adolescente },
  { id: 'adultos', title: 'Adultos', background: adulto },
  { id: 'pareja', title: 'De Pareja', background: pareja },
  { id: 'familia', title: 'Familiar', background: familia },
  { id: 'lenguaje', title: 'Lenguaje', background: lenguaje },
];

const Services = () => {
  const sectionRef = useRef(null);
  const itemsRefs = useRef([]);
  const imagesRefs = useRef([]);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    // ScrollTrigger for each list item to determine which one is "active" (centered on screen)
    itemsRefs.current.forEach((item, index) => {
      ScrollTrigger.create({
        trigger: item,
        start: "top center+=100", // When top of item hits slightly below center
        end: "bottom center+=100",
        onEnter: () => activateService(index),
        onEnterBack: () => activateService(index),
      });
    });

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  const activateService = (index) => {
    setActiveIndex(index);
    
    // Crossfade images with GSAP
    gsap.to(imagesRefs.current, {
      opacity: 0,
      duration: 0.6,
      ease: "power2.inOut"
    });
    
    gsap.to(imagesRefs.current[index], {
      opacity: 1,
      duration: 0.6,
      ease: "power2.inOut"
    });
  };

  const handleMouseEnter = (index) => {
    // Optional: hover changes active state without scroll, but can cause conflict with scroll.
    // For a robust Awwwards-level feel, hover should just preview. 
    // We'll keep the active state strictly to scroll to avoid jitter, 
    // but the CSS handles the hover transform.
  };

  return (
    <section className={styles.section} ref={sectionRef}>
      
      {/* Left Column (List) */}
      <div className={styles.leftColumn}>
        <ul className={styles.servicesList}>
          {servicesData.map((service, idx) => (
            <li 
              key={service.id} 
              className={styles.serviceItem}
              ref={(el) => (itemsRefs.current[idx] = el)}
            >
              <h3 
                className={`${styles.serviceTitle} ${activeIndex === idx ? styles.active : ''}`}
                onMouseEnter={() => handleMouseEnter(idx)}
              >
                {service.title}
              </h3>
            </li>
          ))}
        </ul>
      </div>

      {/* Right Column (Sticky Image) */}
      <div className={styles.rightColumn}>
        <div className={styles.stickyWrapper}>
          <div className={styles.imageContainer}>
            {servicesData.map((service, idx) => (
              <div
  key={`img-${service.id}`}
  className={`${styles.imagePlaceholder} ${activeIndex === idx ? styles.active : ''}`}
  ref={(el) => (imagesRefs.current[idx] = el)}
  style={{
    backgroundImage: service.background ? `url(${service.background})` : 'none',
    backgroundColor: service.color || 'transparent',
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat',
    zIndex: activeIndex === idx ? 2 : 1,
  }}
></div>
            ))}
          </div>
        </div>
      </div>

    </section>
  );
};

export default Services;
