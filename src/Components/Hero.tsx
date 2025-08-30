import React from "react";
import "../Styles/Hero.css";
import heroheight from "../Assests/heroheight.webp";
const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-img">
        <div className="hero-txt">
          <p className="hero-content">Resonance</p>
        </div>
        <div className="hero-seconttxt">
          <p className="hero-para">Aura Pro II</p>
        </div>
        <img src={heroheight} />
      </div>
    </section>
  );
};

export default Hero;
