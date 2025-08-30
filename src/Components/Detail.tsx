import React from "react";
import "../Styles/Detail.css";
import "swiper/css";
import { Swiper, SwiperSlide } from "swiper/react";
import detail1 from "../Assests/detail1.webp";
import detail2 from "../Assests/detail2.webp";
import detail3 from "../Assests/detail3.webp";
const Detail = () => {
  return (
    <section className="detail main-padding">
      <div className="container-fluid">
        <div className="row">
          <div className="col-lg-12">
            <div className="style-info">
              <p className="style-head">Every Detail matters</p>
              <p className="style-content">
                From the stitch to the signal, precision lives here.
              </p>
            </div>
          </div>
          <div className="col-lg-12">
            <Swiper
              spaceBetween={10}
              slidesPerView={3}
              loop={true}
              breakpoints={{
                0: {
                  slidesPerView: 1.5,
                  spaceBetween: 20,
                },
                768: {
                  slidesPerView: 1,
                  spaceBetween: 40,
                },
                932: {
                  slidesPerView: 3,
                  spaceBetween: 20,
                },
              }}
              className="mySwiper"
            >
              <SwiperSlide>
                <img src={detail1} />
              </SwiperSlide>

              <SwiperSlide>
                <img src={detail2} />
              </SwiperSlide>
              <SwiperSlide>
                <img src={detail3} />
              </SwiperSlide>
              <SwiperSlide>
                <img src={detail3} />
              </SwiperSlide>
            </Swiper>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Detail;
