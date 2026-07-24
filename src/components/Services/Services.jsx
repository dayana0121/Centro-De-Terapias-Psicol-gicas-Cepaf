import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import styles from './Services.module.css';

import infantil from '../../assets/images/infantil.png';
import adolescente from '../../assets/images/adolescente.png';
import adulto from '../../assets/images/adultos.png';
import pareja from '../../assets/images/pareja.png';

gsap.registerPlugin(ScrollTrigger);

const servicesData = [
  { 
    id: 'ninos', 
    title: 'Niños', 
    desc: 'Intervención temprana y lúdica para acompañar su desarrollo.',
    background: infantil 
  },
  { 
    id: 'adolescentes', 
    title: 'Adolescentes', 
    desc: 'Un espacio de contención en una etapa de cambios profundos.',
    background: adolescente 
  },
  { 
    id: 'adultos', 
    title: 'Adultos', 
    desc: 'Herramientas prácticas para gestionar la ansiedad, estrés y crisis vitales.',
    background: adulto 
  },
  { 
    id: 'pareja', 
    title: 'Parejas', 
    desc: 'Restaurando la comunicación y reconstruyendo vínculos sanos.',
    background: pareja 
  }
];

const Services = () => {
  const sectionRef = useRef(null);
  const itemsRefs = useRef([]);
  const imagesRefs = useRef([]);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    itemsRefs.current.forEach((item, index) => {
      ScrollTrigger.create({
        trigger: item,
        start: "top center+=100",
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

  return (
    <section className={styles.section} ref={sectionRef}>
      
      {/* Left Column (List) */}
      <div className={styles.leftColumn}>
        <div className={styles.header}>
          <h2>Nuestros Servicios</h2>
        </div>
        <ul className={styles.servicesList}>
          {servicesData.map((service, idx) => (
            <li 
              key={service.id} 
              className={styles.serviceItem}
              ref={(el) => (itemsRefs.current[idx] = el)}
            >
              <h3 className={`${styles.serviceTitle} ${activeIndex === idx ? styles.active : ''}`}>
                {service.title}
              </h3>
              <p className={`${styles.serviceDesc} ${activeIndex === idx ? styles.active : ''}`}>
                {service.desc}
              </p>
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
