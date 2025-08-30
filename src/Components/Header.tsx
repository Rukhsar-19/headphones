import React from "react";
import "../Styles/Header.css";
import { useState } from "react";
import headlogo from "../Assests/headlogo.webp";
import { Link } from "react-router-dom";
const Header = () => {
  const [menuOpen, setMenuOpen] = useState(true);
  return (
    <section className="header">
      <div className="container-fluid">
        <div className="row align-items-center">
          <div className="col-lg-6 col-6">
            <div className="header-left">
              <img src={headlogo} />
              <p className="head-logoname">Resonance</p>
            </div>
          </div>
          <div className="col-lg-6 col-6">
            {/* header-right */}
            <div className="header-right">
              {/* menu toggle */}

              <button
                className="menu-toggle"
                onClick={() => {
                  console.log("menu icon clicked");
                  setMenuOpen(!menuOpen);
                }}
              >
                <i className={menuOpen ? "ri-close-line" : "ri-menu-line"}></i>
              </button>
              {/* menu toggle  end*/}
              <ul className={`headlist ${menuOpen ? "show-nav" : ""}`}>
                <li>
                  <Link to="/">Home</Link>
                </li>
                <li>
                  <Link to="/techspecs">Tech Specs</Link>
                </li>
                {/* jj */}
             
                  <div className="headerbutton">
                    <Link to="/compare-page" className="compare-btn">
                      Compare
                    </Link>
                  </div>
               
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Header;
