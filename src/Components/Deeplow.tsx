import React from "react";
import "../Styles/Deeplow.css";
import "swiper/css";
import { Swiper, SwiperSlide } from "swiper/react";
import girldream from "../Assests/girldream.webp";
import grey from "../Assests/grey.webp";
import feature3 from "../Assests/feature3.webp";
const Deeplow = () => {
  return (
    <section className="deeplow main-padding">
      <div className="container-fluid">
        <div className="row">
          <div className="col-lg-12">
            <Swiper
              spaceBetween={10}
              slidesPerView={1.5}
              loop={true}
              breakpoints={{
                430: {
                  slidesPerView: 1.5,
                  spaceBetween: 20,
                },
                768: {
                  slidesPerView: 1,
                  spaceBetween: 40,
                },
                932: {
                  slidesPerView: 1.5,
                  spaceBetween: 20,
                },
              }}
              className="mySwiper"
            >
              <SwiperSlide>
                <div className="Features-slides">
                  <div className="feature-txt">
                    <p className="feature-content">
                      Deep lows. Lush mids. Airy highs. All perfectly in
                      balance.
                    </p>
                  </div>
                  <img src={girldream} />
                </div>
              </SwiperSlide>

              <SwiperSlide>
                {/* <div className="Features-slides">
                <img src={freature2} />
                <div className="feature-txt">
                  <p className="feature-content">
                   Silence distractions. Control everything with a gentle tap.
                  </p>
                </div>
              </div> */}
                <div className="Features-slides  feature-back">
                  <div className="feature-txt">
                    <p className="feature-content">
                      Silence distractions. Control everything with a gentle
                      tap.
                    </p>
                  </div>
                  <img src={grey} />
                </div>
              </SwiperSlide>
              {/* <SwiperSlide>
                    <div className="Features-slides">
                <img src={feature3} />
                <div className="feature-txt">
                  <p className="feature-content">
                Thoughtfully packed in plastic-free, high quality materials.
                  </p>
                </div>
              </div>
              </SwiperSlide> */}
            </Swiper>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Deeplow;
