import React from "react";
import { Coffee } from "lucide-react";
import Btn from "../Btn";
import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <div className="maxWidth grid grid-cols-1 items-center gap-10 md:gap-12 lg:grid-cols-2 lg:gap-10">
      {/* LEFT CONTENT */}
      <div className="flex flex-col gap-6">
        <span className="text-textBrown text-[14px] font-medium tracking-[2px] sm:text-[16px]">
          WELCOME TO CAFE MAISON
        </span>

        <h1 className="text-[38px] leading-[1.15] font-semibold text-[#2F2321] sm:text-[48px] md:text-[54px] lg:text-[56px] xl:text-[64px]">
          Coffee made
          <span className="text-textBrown">with love,</span>
          served with warmth.
        </h1>

        <p className="max-w-[480px] text-[14px] leading-7 text-gray-400 sm:text-[15px]">
          More than just coffee. A cozy corner where every cup tells a story and
          every moment feels special.
        </p>

        {/* BUTTONS */}
        <div className="flex flex-wrap items-center gap-3 sm:gap-4">
          <Link to={"menu"}>
            <Btn
              text="text-[15px] sm:text-[17px]"
              bg="bg-btnBrown"
              color="text-white"
              children="Explore Menu"
            />
          </Link>

          <Link to={"about"}>
            <Btn
              bg="bg-none"
              text="text-[15px] sm:text-[17px]"
              border="border-2 border-gray-200"
              children="Our Story"
            />
          </Link>
        </div>

        {/* STATISTICS */}
        <div className="mt-4 grid grid-cols-3 gap-3 border-t border-gray-100 pt-6 sm:gap-6">
          <div className="flex flex-col gap-1">
            <h3 className="text-[24px] font-semibold text-[#2F2321] sm:text-[28px]">
              5+
            </h3>
            <span className="text-[11px] text-gray-400 sm:text-[14px]">
              Years of love
            </span>
          </div>

          <div className="flex flex-col gap-1">
            <h3 className="text-[24px] font-semibold text-[#2F2321] sm:text-[28px]">
              20+
            </h3>
            <span className="text-[11px] text-gray-400 sm:text-[14px]">
              Coffee options
            </span>
          </div>

          <div className="flex flex-col gap-1">
            <h3 className="text-[24px] font-semibold text-[#2F2321] sm:text-[28px]">
              100%
            </h3>
            <span className="text-[11px] text-gray-400 sm:text-[14px]">
              Fresh moments
            </span>
          </div>
        </div>
      </div>

      {/* RIGHT IMAGE */}

      <div className="relative aspect-[600/580] w-full overflow-hidden rounded-t-[120px] rounded-b-[24px] lg:rounded-t-[190px]">
        <img
          src="https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=1000&q=85"
          alt="Freshly brewed coffee"
          className="h-full w-full object-cover"
        />

        {/* COFFEE CARD */}
        <div className="absolute bottom-4 left-4 flex items-center gap-3.5 rounded-2xl bg-[#F9F6F0] px-4 py-4 shadow-lg sm:bottom-5 sm:left-5 sm:px-5 sm:py-5 lg:bottom-7 lg:left-7">
          <Coffee className="h-6 w-6 shrink-0 text-[#A55D42]" />

          <div className="whitespace-nowrap">
            <h4 className="text-[15px] font-bold text-[#2F2321] sm:text-base">
              Freshly brewed
            </h4>

            <p className="text-[12px] text-gray-500 sm:text-[13px]">
              Every single day
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
