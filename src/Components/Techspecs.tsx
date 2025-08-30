import React from "react";
import "../Styles/Techspecs.css";
import headlogo from "../Assests/headlogo.webp";
import { Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/effect-coverflow";
import { useState, useEffect } from "react";
import "swiper/css/thumbs";

import { EffectCoverflow, Thumbs } from "swiper/modules";
import style1 from "../Assests/style1.webp";
import jj from "../Assests/jj.webp";
import style3 from "../Assests/style3.webp";
import yellow from "../Assests/yellow.webp";
import red from "../Assests/red.webp";
import green from "../Assests/green.webp";
import { Swiper as SwiperClass } from "swiper";
import Header from "./Header";

const Techspecs = () => {
  // r
  const [menuOpen, setMenuOpen] = useState(true);
  // hh
  const [mainSwiper, setMainSwiper] = useState<SwiperClass | null>(null);

  const [thumbsSwiper, setThumbsSwiper] = useState<SwiperClass | null>(null);

  const [readyThumbs, setReadyThumbs] = useState(false);

  useEffect(() => {
    if (thumbsSwiper) setReadyThumbs(true);
  }, [thumbsSwiper]);
  return (
    <>
      <div className="techspecheader">
        <Header />
      </div>
      <section className="techspecs">
        <div className="container">
          <div
            className="row"
            style={{
              borderBottom: "2px solid rgb(230,230,230)",
              paddingBottom: "76px",
            }}
          >
            <div className="col-lg-3 col-12">
              <p className="specs-leftside">Color</p>
            </div>
            <div className="col-lg-9 col-12">
              <div className="specs-rightside">
                <Swiper
                  effect={"coverflow"}
                  grabCursor={true}
                  slidesPerView={1}
                  centeredSlides={true}
                  loop={true}
                  spaceBetween={0}
                  onSwiper={setMainSwiper}
                  coverflowEffect={{
                    rotate: 50,
                    stretch: 0,
                    depth: 100,
                    modifier: 1,
                  }}
                  modules={[EffectCoverflow, Thumbs]}
                  thumbs={{
                    swiper:
                      thumbsSwiper && !thumbsSwiper.destroyed
                        ? thumbsSwiper
                        : null,
                  }}
                  className="mySwiper mainSwiper"
                >
                  <SwiperSlide>
                    <img src={jj} className="slide-blur" />
                  </SwiperSlide>
                  <SwiperSlide>
                    <img src={style1} className="slide-blur" />
                  </SwiperSlide>
                  <SwiperSlide>
                    <img src={style3} className="slide-blur" />
                  </SwiperSlide>
                </Swiper>

                <Swiper
                  onSwiper={setThumbsSwiper}
                  watchSlidesProgress={true}
                  slidesPerView={3}
                  grabCursor={true}
                  loop={true}
                  spaceBetween={10}
                  modules={[Thumbs]}
                  className="thumbSwiper"
                >
                  <SwiperSlide>
                    <img src={yellow} className="thumbnail-img" />
                  </SwiperSlide>
                  <SwiperSlide>
                    <img src={green} className="thumbnail-img" />
                  </SwiperSlide>
                  <SwiperSlide>
                    <img src={red} className="thumbnail-img" />
                  </SwiperSlide>
                </Swiper>
              </div>
            </div>
          </div>
          {/* 2 */}
          <div
            className="row specs-row"
            style={{
              borderBottom: "2px solid rgb(230,230,230)",
              paddingBottom: "11px",
            }}
          >
            <div className="col-lg-3 col-12">
              <p className="specs-leftside">Audio Technology</p>
            </div>
            <div className="col-lg-9 col-12">
              <div className="specs-rightside">
                <p className="specs-content">
                  <li> Custom-tuned 40mm Resonance™ drivers for deep bass.</li>
                  <li>Ultra-low distortion signal processing.</li>
                  <li>Adaptive Sound Sculpting™ — real-time EQ.</li>
                  <li>Spatial Audio Calibration with dynamic head tracking.</li>
                  <li>
                    Natural Voice Isolation for calls, focus, and immersive
                    listening.
                  </li>
                  <li>
                    Pressure-balancing acoustic vents for long-wear comfort.
                  </li>
                </p>
              </div>
            </div>
          </div>
          {/* 2 */}
          {/* 3 */}
          <div
            className="row specs-row"
            style={{
              borderBottom: "2px solid rgb(230,230,230)",
              paddingBottom: "11px",
            }}
          >
            <div className="col-lg-3 col-12">
              <p className="specs-leftside">Intelligence</p>
            </div>
            <div className="col-lg-9 col-12">
              <div className="specs-rightside">
                <p className="specs-content">
               <li>Dual noise-targeting microphones.</li>  
                 <li>Internal ear-position mic for personalized audio tuning.</li>
                 <li>Proximity & motion sensors to detect wear and usage.</li>
                  <li>Gesture-aware force sensor for effortless control.</li>
                  <li>Accelerometer-assisted voice capture for clarity on the move.</li>
                </p>
              </div>
            </div>
          </div>
          {/* 3 */}
          {/* 4 */}
          <div
            className="row specs-row"
            style={{
              borderBottom: "2px solid rgb(230,230,230)",
              paddingBottom: "11px",
            }}
          >
            <div className="col-lg-3 col-12">
              <p className="specs-leftside">Power</p>
            </div>
            <div className="col-lg-9 col-12">
              <div className="specs-rightside">
                <p className="specs-content">
                <li>Custom-designed R2 Sound Core chip.</li>
                  <li>Advanced audio algorithms tuned for emotional clarity.</li>
                <li>Onboard neural audio engine for Spatial Audio and Adaptive EQ.</li>
                </p>
              </div>
            </div>
          </div>
          {/* 4 */}
          {/* 5 */}
          <div
            className="row specs-row"
            style={{
              borderBottom: "2px solid rgb(230,230,230)",
              paddingBottom: "11px",
            }}
          >
            <div className="col-lg-3 col-12">
              <p className="specs-leftside">Controls</p>
            </div>
            <div className="col-lg-9 col-12">
              <div className="specs-rightside">
                <p className="specs-content">
                  <li>Tap once to play/pause or answer a call.</li>
                 <li>Tap twice to skip forward or end a call.</li>
                 <li>Tap three times to rewind.</li>
                 <li>Press and hold to access voice assistant.</li>
                 <li>Automatic mute when removed, smart resume when worn.</li>
                </p>
              </div>
            </div>
          </div>
          {/* 5 */}
          {/* 6 */}
          <div
            className="row specs-row"
            style={{
              borderBottom: "2px solid rgb(230,230,230)",
              paddingBottom: "11px",
            }}
          >
            <div className="col-lg-3 col-12">
              <p className="specs-leftside">Built for the Elements</p>
            </div>
            <div className="col-lg-9 col-12">
              <div className="specs-rightside">
                <p className="specs-content">
            <li>Rated IPX4 for sweat and weather resistance.</li>
            <li>Designed for long sessions, light activity, or relaxed stillness.</li>
                </p>
              </div>
            </div>
          </div>
          {/* 6 */}
            <div
            className="row specs-row"
            style={{
              borderBottom: "2px solid rgb(230,230,230)",
              paddingBottom: "11px",
            }}
          >
            <div className="col-lg-3 col-12">
              <p className="specs-leftside">Battery</p>
            </div>
            <div className="col-lg-9 col-12">
              <div className="specs-rightside">
                <p className="specs-content">
            <li>Up to 36 hours total listening time with case.</li>
            <li>Up to 6.5 hours on a single charge.</li>
            <li>Fast charge: 10 minutes = 2 hours of play.</li>
            <li>USB-C charging + Qi-compatible wireless charging.</li>
            <li>LED status light + Find My compatible tone alert.</li>
                </p>
              </div>
            </div>
          </div>
          {/* 7 */}
          <div
            className="row specs-row"
            style={{
              borderBottom: "2px solid rgb(230,230,230)",
              paddingBottom: "11px",
            }}
          >
            <div className="col-lg-3 col-12">
              <p className="specs-leftside">Connectivity</p>
            </div>
            <div className="col-lg-9 col-12">
              <div className="specs-rightside">
                <p className="specs-content">
                 <li>Bluetooth® 5.3 low-latency audio.</li>
                 <li>Multipoint connection with auto handoff.</li>
                 <li>Seamless pairing across all your devices.</li>
                </p>
              </div>
            </div>
          </div>
          {/* 7 */}
          {/* 8 */}
          <div
            className="row specs-row"
            style={{
              borderBottom: "2px solid rgb(230,230,230)",
              paddingBottom: "11px",
            }}
          >
            <div className="col-lg-3 col-12">
              <p className="specs-leftside">Materials</p>
            </div>
            <div className="col-lg-9 col-12">
              <div className="specs-rightside">
                <p className="specs-content">
              <li>100% recycled aluminum in internal frames.</li>
              <li>Bio-based mesh ear padding.</li>
              <li>Rare earth magnets sourced from reclaimed materials.</li>
              <li>Plastic-free, fiber-based packaging.</li>
              <li>Assembled in Zero Waste-certified facilities.</li>
                </p>
              </div>
            </div>
          </div>
          {/* 8 */}
          {/* 9 */}
          <div
            className="row specs-row"
            style={{
              borderBottom: "2px solid rgb(230,230,230)",
              paddingBottom: "11px",
            }}
          >
            <div className="col-lg-3 col-12">
              <p className="specs-leftside">Sustainability & Materials</p>
            </div>
            <div className="col-lg-9  col-12">
              <div className="specs-rightside">
                <p className="specs-content">
                 <li>100% recycled aluminum in internal frames.</li>
                 <li>Bio-based mesh ear padding.</li>
                 <li>Rare earth magnets sourced from reclaimed materials.</li>
                 <li>Plastic-free, fiber-based packaging.</li>
                 <li>Assembled in Zero Waste-certified facilities.</li>
                </p>
              </div>
            </div>
          </div>
          {/* 9 */}
        </div>
      </section>
    </>
  );
};

export default Techspecs;
