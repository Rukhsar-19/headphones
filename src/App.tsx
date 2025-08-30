import React from "react";

import "./App.css";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "./Styles/Commonstyles.css";
import "remixicon/fonts/remixicon.css";
import Header from "./Components/Header";
import Hero from "./Components/Hero";
import Yourstyle from "./Components/Yourstyle";
import Deeplow from "./Components/Deeplow";
import Detail from "./Components/Detail";
import Dream from "./Components/Dream";
import Footer from "./Components/Footer";
import Techspecs from "./Components/Techspecs";
import Home from "./Components/Home";
import Compare from "./Components/Compare";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/techspecs" element={<Techspecs />} />
          <Route path="/compare-page" element={<Compare />} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </>
  );
}

export default App;
