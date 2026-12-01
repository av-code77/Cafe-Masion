
import React from "react";
import { Coffee, Heart, Trees } from "lucide-react";

const features = [
  {
    id: 1,
    icon: Coffee,
    title: "Great Coffee",
    description: "We care about every bean, every detail and every cup.",
  },
  {
    id: 2,
    icon: Trees,
    title: "Warm Hospitality",
    description: "We want everyone to feel welcome and comfortable.",
  },
  {
    id: 3,
    icon: Heart,
    title: "Fresh & Natural",
    description: "We value fresh ingredients and simple quality.",
  },
];

const OurValues = () => {
  return (
    <div className="mTop">
      <div className="text-center">
        <span className="text-textBrown text-[12px] font-medium tracking-[2px] sm:text-[13px]">
          WELCOME TO CAFE MAISON
        </span>
        <h2 className="mt-2 text-[30px] font-semibold text-[#36231F] sm:text-[36px] lg:text-[38px]">
          Our values
        </h2>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-5 sm:mt-10 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 lg:gap-7">
        {features.map((el) => {
          const Icon = el.icon;
          return (
            <div
              key={el.id}
              className="flex flex-col gap-4 rounded-2xl bg-alert px-6 py-7 transition-shadow duration-300 hover:shadow-md sm:px-7 sm:py-8"
            >
              <Icon className="h-8 w-8 text-textBrown" strokeWidth={1.7} />
              <h4 className="text-[18px] font-semibold text-[#36231F] sm:text-[20px]">
                {el.title}
              </h4>
              <p className="text-[14px] leading-7 text-gray-500 sm:text-[15px]">
                {el.description}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default OurValues;
