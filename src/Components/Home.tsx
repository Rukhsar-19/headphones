import React from "react";
import Yourstyle from "./Yourstyle";
import Deeplow from "./Deeplow";
import Detail from "./Detail";
import Dream from "./Dream";
import Hero from "./Hero";
import Header from "./Header";

const Home = () => {
  return (
    <div>
      <Header />
      <Hero />
      <Yourstyle />
      <Deeplow />
      <Detail />
      <Dream />
    </div>
  );
};

export default Home;
