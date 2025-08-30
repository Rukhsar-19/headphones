import React from "react";
import "../Styles/Compare.css";
import { Link } from "react-router-dom";
import headlogo from "../Assests/headlogo.webp";
import compare1 from "../Assests/compare1.webp";
import compare2 from "../Assests/compare2.webp";
import chip from "../Assests/chip.webp";
import speaker from "../Assests/speaker.webp";
import usersound from "../Assests/usersound.webp";
import equalizer from "../Assests/equalizer.webp";
import minus from "../Assests/minus.webp";
import microphone from "../Assests/microphone.webp";
import batterycharging from "../Assests/batterycharging.webp";
import ear from "../Assests/ear.webp";
import drop from "../Assests/drop.webp";
import handtap from "../Assests/handtap.webp";
import { useState } from "react";
import Header from "./Header";

const Compare = () => {
  const [menuOpen, setMenuOpen] = useState(true);
  return (
    <>
      <div className="techspecheader">
        <Header />
      </div>

      <section className="compare">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-12 col-12">
              <div className="style-info">
                <p className="style-head">Compare Resonance models</p>
                <p className="style-content">
                  Get help choosing. Chat with a Specialist.
                </p>
              </div>
            </div>
            <div className="row  justify-content-center row-radius">
            <div className="col-lg-4 col-6 px-lg-2 px-0 ">
              <div className="compare-sectionone">
                <div className="compare-card">
                  <p className="compare-head">Aura Pro II</p>
                  <img src={compare1} />
                  <p className="compare-start">Starting at $320</p>
                  <div className="comare-buy">
                    <button className="compare-btn">Buy Now</button>
                  </div>
                </div>
                <ul className="list-compare">
                  <li>
                    <img src={chip} /> R1 Chip
                  </li>
                  <li>
                    <img src={speaker} /> 2x more Active Noise Cancellation
                  </li>
                  <li>
                    <img src={usersound} /> Personalized Spatial Audio
                  </li>
                  <li>
                    <img src={equalizer} /> Lossless Audio
                  </li>
                  <li>
                    <img src={minus} /> None
                  </li>
                  <li>
                    <img src={minus} /> None
                  </li>
                  <li>
                    <img src={batterycharging} /> Up to 17 hours of listening
                  </li>
                  <li>
                    <img src={minus} /> None
                  </li>
                  <li>
                    <img src={microphone} /> 5 microphones total
                  </li>
                </ul>
              </div>
            </div>
            <div className="col-lg-4  col-6 px-lg-2 px-0">
              <div className="compare-sectionone">
                <div className="compare-card">
                  <p className="compare-head">Flow II</p>
                  <img src={compare2} />
                  <p className="compare-start">Starting at $320</p>
                  <div className="comare-buy">
                    <button className="compare-btn">Buy Now</button>
                  </div>
                </div>
                <ul className="list-compare">
                  <li>
                    <img src={chip} /> R2 Chip
                  </li>
                  <li>
                    <img src={speaker} /> Active Noise Cancellation
                  </li>
                  <li>
                    <img src={usersound} /> Personalized Spatial Audio
                  </li>

                  <li>
                    <img src={minus} /> None
                  </li>
                  <li>
                    <img src={ear} /> Hearing Test and Hearing Protection
                  </li>
                  <li>
                    <img src={handtap} /> Touch sensor
                  </li>
                  <li>
                    <img src={batterycharging} /> Up to 17 hours of listening
                  </li>
                  <li>
                    <img src={drop} /> Water resistant
                  </li>
                  <li>
                    <img src={microphone} /> Dual beamforming microphones
                  </li>
                </ul>
              </div>
            </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Compare;
