import React from "react";

const Hero = () => {
  return (
    <div className=" grid grid-cols-1 items-center gap-8 sm:gap-10 lg:grid-cols-2 lg:gap-20">
      <div className="flex flex-col gap-5 sm:gap-6">
        <span className="text-textBrown text-[13px] font-medium tracking-[2px] sm:text-[15px]">
          OUR STORY
        </span>

        <h1 className="text-[34px] leading-[1.15] font-semibold text-[#36231F] sm:text-[40px] lg:text-[44px]">
          A place where <span className="text-textBrown italic">coffee</span>
          feels like home.
        </h1>

        <div className="flex flex-col gap-4">
          <p className="text-[14px] leading-[2] text-gray-500 sm:text-[15px]">
            Café Maison started with a simple idea: create a place where people
            can slow down, enjoy good coffee and spend meaningful time together.
          </p>

          <p className="text-[14px] leading-[2] text-gray-500 sm:text-[15px]">
            We believe that the best moments are often the simplest ones — a
            warm cup of coffee, a good conversation and a welcoming atmosphere.
          </p>
        </div>
      </div>

      <div className="w-full overflow-hidden rounded-[24px]">
        <img
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSbooTcgeMj1Qox5ZTm1mvtCTV1JEddooGV_m7apRNAiw&s=10"
          alt="Cafe Maison"
          className="aspect-[6/5] w-full object-cover"
        />
      </div>
    </div>
  );
};

export default Hero;
