import React from "react";
import "../Styles/Dream.css";
import dream from "../Assests/dream.webp";
const Dream = () => {
  return (
    <section className="dream">
      <div className="dream-background">
        <img src={dream} />
        <div className="dream-txt">
          <p className="dream-head">Dreamlike Sound</p>
          <p className="dream-para">Starting at $320 — Available Now.</p>
          <div className="dreambtn">
            <button className="buybtn">Buy Now</button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Dream;
