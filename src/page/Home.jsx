import React from "react";
import Hero from "../components/Home/Hero";
import Features from "../components/Home/Features";
import ProductList from "../components/Home/ProductList";

const Home = () => {
  return (
    <section className="bg-page pBlock w-full">
      <Hero />
      <Features />
      <ProductList />
    </section>
  );
};

export default Home;
