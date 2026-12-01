import React from "react";
import { Coffee, Heart, Trees } from "lucide-react";

const features = [
  {
    id: 1,
    icon: Coffee,
    title: "Quality Coffee",
    description: "Carefully selected beans for the perfect taste.",
  },
  {
    id: 2,
    icon: Trees,
    title: "Made With Love",
    description: "Every cup is prepared with attention and care.",
  },
  {
    id: 3,
    icon: Heart,
    title: "Fresh Ingredients",
    description: "Fresh ingredients make every bite special.",
  },
];

const Features = () => {
  return (
    <section className="bg-alert mTop w-full py-8 sm:py-10 lg:py-12">
      <div className="maxWidth grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-10">
        {features.map((feature) => {
          const Icon = feature.icon;

          return (
            <div key={feature.id} className="flex items-start gap-4">
              <div className="bg-page flex h-12 w-12 shrink-0 items-center justify-center rounded-full">
                <Icon className="text-btnBrown h-6 w-6" strokeWidth={1.8} />
              </div>

              <div className="flex min-w-0 flex-col gap-2">
                <h3 className="text-[16px] font-semibold text-black sm:text-[17px]">
                  {feature.title}
                </h3>

                <p className="max-w-[280px] text-[13px] leading-6 text-gray-500 sm:text-[14px]">
                  {feature.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Features;
