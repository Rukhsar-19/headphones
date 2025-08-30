import React from "react";
import "../Styles/Footer.css";
import headlogo from "../Assests/headlogo.webp";
const Footer = () => {
  return (
    <>
      <section className="footer">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="footer-centercontent">
                <p className="foot-head">Sound. Presence. Purpose.</p>
                <p className="foot-para">
                  Focused on crafting immersive audio experiences. We believe
                  sound should not just be heard—it should move you.
                </p>
                <div className="footer-btn">
                  <button className="buybtn">Aura Pro II</button>
                  <button className="buybtn">Flow II</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="footer-top">
        <div className="container">
          <div className="row">
            <div className="col-lg-6 col-6">
              <div className="header-left">
                <img src={headlogo} />
                <p className="head-logoname">Resonance</p>
              </div>
            </div>
            <div className="col-lg-6 col-12">
              <div className="footer-right">
                <div className="foot-copyrights">
                  <a href="#">© 2025 Resonance. All rights reserved.</a>
                </div>
                <div className="foot-logos">
                  <i className="ri-discord-line"></i>
                  <i className="ri-xrp-fill"></i>
                  <i className="ri-infinity-line"></i>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Footer;
