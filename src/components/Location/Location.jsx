import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import styles from './Location.module.css';

gsap.registerPlugin(ScrollTrigger);

const Location = () => {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const mapRef = useRef(null);
  const infoRef = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 70%",
      }
    });

    tl.fromTo(titleRef.current, 
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 1, ease: "power3.out" }
    )
    .fromTo(infoRef.current,
      { opacity: 0, x: -30 },
      { opacity: 1, x: 0, duration: 1, ease: "power3.out" },
      "-=0.5"
    )
    .fromTo(mapRef.current,
      { opacity: 0, scale: 0.95 },
      { opacity: 1, scale: 1, duration: 1.5, ease: "power4.out" },
      "-=0.8"
    );

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  return (
    <section className={styles.locationSection} ref={sectionRef}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 ref={titleRef} className={styles.mainTitle}>Dónde encontrarnos</h2>
        </div>
        
        <div className={styles.content}>
          <div className={styles.infoColumn} ref={infoRef}>
            <p className={styles.desc}>
              Un espacio diseñado para tu tranquilidad. Ven a conocernos y da el primer paso hacia tu bienestar.
            </p>
            <div className={styles.addressBlock}>
              <h3>Dirección</h3>
              <p>Centro De Terapias Psicológicas-Cepaf</p>
              <p>Lima, Perú</p>
            </div>
            <div className={styles.addressBlock}>
              <h3>Horarios</h3>
              <p>Lunes a Viernes: 9am - 8pm</p>
              <p>Sábados: 9am - 2pm</p>
            </div>
          </div>

          <div className={styles.mapColumn} ref={mapRef}>
            <div className={styles.mapWrapper}>
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d15606.391295980073!2d-77.036111!3d-12.067222!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9105c900388b9abf%3A0xfac34ba48c48f650!2sCentro%20De%20Terapias%20Psicol%C3%B3gicas-Cepaf!5e0!3m2!1sen!2spe!4v1700000000000!5m2!1sen!2spe" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen="" 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                className={styles.iframe}
                title="Google Maps Location"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Location;
