import React, { useState } from "react";
import products from "../components/data/product";
import ProductsItem from "../components/ProductItem";

const Menu = () => {
  const [active, setActive] = useState("All");

  const filteredProducts =
    active === "All" ? products : products.filter((el) => active === el.category);
  return (
    <section className="pBlock bg-page">
      <div className="maxWidth">
        {/* HEADER */}
        <div className="mx-auto flex max-w-[700px] flex-col items-center gap-4 text-center">
          <span className="text-textBrown text-[13px] font-medium tracking-[2px] sm:text-[15px]">
            DISCOVER OUR MENU
          </span>

          <h2 className="text-[32px] leading-tight font-semibold text-[#2F2321] sm:text-[40px] md:text-[44px]">
            A little taste of happiness
          </h2>

          <p className="max-w-[560px] text-[14px] leading-7 text-gray-400 sm:text-[15px]">
            From freshly brewed coffee to handmade desserts, there's something
            special waiting for you.
          </p>

          {/* CATEGORY FILTERS */}
          <div className="mt-3 flex flex-wrap items-center justify-center gap-3">
            {["All", "Coffee", "Dessert"].map((category) => (
              <button
                key={category}
                type="button"
                className={`btnSort transition-all duration-300 ${
                  active === category ? "active" : ""
                }`}
                onClick={() => setActive(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* PRODUCTS GRID */}
        <div className="mt-10 grid grid-cols-1 gap-5 sm:mt-12 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 lg:gap-7">
          {filteredProducts.map((el) => (
            <ProductsItem
              key={el.id}
              img={el.img}
              category={el.category}
              name={el.name}
              price={el.price}
              description={el.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Menu;
