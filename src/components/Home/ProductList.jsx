import { ArrowRight } from "lucide-react";
import React from "react";
import { Link } from "react-router-dom";
import products from "../data/product";
import ProductsItem from "../ProductItem";

const ProductList = () => {
  return (
    <section className="maxWidth mTop">
      {/* HEADER */}
      <div className="mb-8 flex flex-col gap-4 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex flex-col gap-2">
          <span className="text-textBrown text-[13px] font-medium tracking-[2px] sm:text-[15px]">
            OUR FAVORITES
          </span>

          <h2 className="text-[28px] leading-tight font-semibold text-[#2F2321] sm:text-[34px] md:text-[38px]">
            Made for your moments.
          </h2>
        </div>

        <Link
          className="group text-textBrown hover:text-btnBrown flex w-fit items-center gap-2 text-[14px] font-medium transition-colors sm:text-[15px]"
          to="menu"
        >
          View all menu
          <ArrowRight
            size={18}
            className="transition-transform duration-300 group-hover:translate-x-1"
          />
        </Link>
      </div>

      {/* PRODUCTS GRID */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 lg:gap-7">
        {products.slice(0, 3).map((el) => (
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
    </section>
  );
};

export default ProductList;
