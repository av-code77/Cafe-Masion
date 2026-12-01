import React from "react";
import Hero from "../components/About/Hero";
import OurValues from "../components/About/OurValues";

const About = () => {
  return (
    <section className="pBlock bg-page">
      <div className="maxWidth">
        <Hero />
        <OurValues/>
      </div>

    </section>
  );
};

export default About;
