import React from "react";
import "../Styles/Yoursyle.css";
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

const Yourstyle = () => {
  // hh
  const [mainSwiper, setMainSwiper] = useState<SwiperClass | null>(null);

  const [thumbsSwiper, setThumbsSwiper] = useState<SwiperClass | null>(null);

  const [readyThumbs, setReadyThumbs] = useState(false);

  useEffect(() => {
    if (thumbsSwiper) setReadyThumbs(true);
  }, [thumbsSwiper]);

  return (
    <section className="yourstyle main-padding">
      <div className="container-fluid">
        <div className="row">
          <div className="col-lg-12">
            <div className="style-info">
              <p className="style-head">Your Style. Your Sound.</p>
              <p className="style-content">
                Studio-grade acoustics that dissolve distractions and awaken
                clarity.
              </p>
            </div>
          </div>
          <div className="col-lg-12">
            <Swiper
              effect={"coverflow"}
              grabCursor={true}
              slidesPerView={4}
              centeredSlides={true}
              loop={true}
              spaceBetween={30}
              onSwiper={setMainSwiper}
              coverflowEffect={{
                rotate: 20,
                stretch: 0,
                depth: 100,
                modifier: 1,
              }}
              // hh
              breakpoints={{
                0: {
                  slidesPerView: 1,
                  spaceBetween: 20,
                },
                768: {
                  slidesPerView: 1,
                  spaceBetween: 40,
                },
                932: {
                  slidesPerView: 4,
                  spaceBetween: 20,
                },
              }}
              // hh

              modules={[EffectCoverflow, Thumbs]}
              thumbs={{
                swiper:
                  thumbsSwiper && !thumbsSwiper.destroyed ? thumbsSwiper : null,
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
            {/* newline */}
            <div className="choosecolor">
              <p className="color-select">
                Choose a color that fits your flow.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Yourstyle;
