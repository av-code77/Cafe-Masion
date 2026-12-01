import React from "react";
import { Coffee, Mail } from "lucide-react";
import { Link } from "react-router-dom";
import In from "../assets/icons/in.svg";
import Fb from "../assets/icons/fb.svg";

const Footer = () => {
  const links = [
    { to: "/", label: "Home" },
    { to: "/menu", label: "Menu" },
    { to: "/about", label: "About" },
    { to: "/contacts", label: "Contacts" },
  ];

  const iconStyle =
    "flex h-[45px] w-[45px] shrink-0 items-center justify-center rounded-full bg-[#59483F]/80 transition-colors duration-300 hover:bg-[#725C50]";

  return (
    <footer className="bg-footer px-5 pt-10  mt-auto sm:px-8 sm:pt-12 lg:px-10 lg:pt-14">
      <div className="mx-auto grid max-w-[1300px] grid-cols-1 gap-10 pb-10 sm:grid-cols-2 sm:gap-12 lg:grid-cols-3 lg:gap-16 lg:pb-14">
        {/* Brand */}
        <div>
          <h3 className="mb-3 flex items-center gap-2">
            <Coffee className="text-btnBrown" />
            <span className="text-[20px] text-white">cafe maison</span>
          </h3>

          <p className="max-w-[320px] text-[15px] leading-6 text-gray-300">
            A little place for good coffee, warm conversations and sweet
            moments.
          </p>
        </div>

        {/* Quick Links */}
        <div className="flex flex-col gap-3">
          <h3 className="mb-1 text-[20px] text-white">Quick Links</h3>

          {links.map(({ to, label }) => (
            <Link
              to={to}
              key={to}
              className="w-fit text-[14px] text-gray-300 transition-colors duration-300 hover:text-white"
            >
              {label}
            </Link>
          ))}
        </div>

        {/* Follow Us */}
        <div className="flex flex-col gap-4">
          <h3 className="text-[20px] text-white">Follow Us</h3>

          <div className="flex items-center gap-3">
            <a
              href="mailto:hello@cafemaison.com"
              aria-label="Email"
              className={iconStyle}
            >
              <Mail size={20} className="text-white" />
            </a>

            <a href="#" aria-label="Instagram" className={iconStyle}>
              <img src={In} alt="" className="h-5 w-5" />
            </a>

            <a href="#" aria-label="Facebook" className={iconStyle}>
              <img src={Fb} alt="" className="h-5 w-5" />
            </a>
          </div>

          <a
            href="mailto:hello@cafemaison.com"
            className="w-fit text-[15px] text-gray-300 transition-colors hover:text-white"
          >
            hello@cafemaison.com
          </a>
        </div>
      </div>

      {/* Copyright */}
      <div className="mx-auto max-w-[1300px] border-t border-gray-700 py-5 text-center">
        <p className="text-[13px] text-gray-400 sm:text-[14px]">
          &copy; 2026 All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
