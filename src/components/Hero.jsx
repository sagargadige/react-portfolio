import React, { useEffect, useRef } from 'react'
import Typed from 'typed.js'

const Hero = () => {
  const typedRef = useRef(null)

  useEffect(() => {
    const typed = new Typed(typedRef.current, {
      strings: ['Designer', 'Developer', 'Freelancer', 'Photographer'],
      typeSpeed: 80,
      backSpeed: 50,
      backDelay: 1500,
      loop: true,
    })

    return () => {
      typed.destroy()
    }
  }, [])

  return (
    <section id="hero" className="hero section dark-background">
      
      <img
        src="assets/img/profile/profile-bg-5.webp"
        alt="Hero Background"
        data-aos="fade-in"
        className="hero-img"
      />

      <div className="container" data-aos="fade-up" data-aos-delay="100">
        <div className="row justify-content-center">
          <div className="col-lg-8 text-center">

            <h2>Hi, I'm Alex Morgan</h2>

            <p>
              I'm a <span ref={typedRef} className="typed-text"></span>
            </p>

            <div className="social-links">
              <a href="#"><i className="bi bi-twitter-x"></i></a>
              <a href="#"><i className="bi bi-facebook"></i></a>
              <a href="#"><i className="bi bi-instagram"></i></a>
              <a href="#"><i className="bi bi-linkedin"></i></a>
            </div>

          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
