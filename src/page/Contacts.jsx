
import React from "react";
import location from "../assets/icons/location.svg";
import phone from "../assets/icons/phone.svg";
import mail from "../assets/icons/mail.svg";
import clock from "../assets/icons/clock.svg";
import Btn from "../components/Btn";

const Contacts = () => {
  const contacts = [
    {
      id: 1,
      icon: location,
      title: "Our Location",
      description: "Dushanbe, Tajikistan",
    },
    {
      id: 2,
      icon: phone,
      title: "Phone Number",
      description: "+992 900 000 000",
    },
    {
      id: 3,
      icon: mail,
      title: "Email Address",
      description: "hello@cafemaison.com",
    },
    {
      id: 4,
      icon: clock,
      title: "Opening Hours",
      description: "Every day: 08:00 – 22:00",
    },
  ];

  return (
    <div className="pBlock bg-page">
      <div className="maxWidth">
        <div className="mb-10 flex flex-col items-center gap-3 text-center sm:mb-14">
          <span className="text-textBrown text-[12px] font-medium tracking-[2px] sm:text-[13px]">
            GET IN TOUCH
          </span>
          <h2 className="text-[30px] leading-tight font-semibold text-[#36231F] sm:text-[36px] lg:text-[40px]">
            We'd love to hear from you
          </h2>
          <p className="text-[14px] leading-7 text-gray-400 sm:text-[15px]">
            Have a question? Send us a message.
          </p>
        </div>

        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="flex flex-col gap-6 lg:items-start">
            {contacts.map((el) => {
              return (
                <div key={el.id} className="flex items-center gap-4">
                  <div className="bg-alert flex h-12 w-12 shrink-0 items-center justify-center rounded-xl sm:h-14 sm:w-14">
                    <img
                      src={el.icon}
                      alt=""
                      className="h-5 w-5 object-contain sm:h-6 sm:w-6"
                    />
                  </div>
                  <div>
                    <h3 className="mb-1 text-[14px] font-semibold text-[#36231F] sm:text-[15px]">
                      {el.title}
                    </h3>
                    <p className="text-[13px] leading-6 text-gray-400 sm:text-[14px]">
                      {el.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <form className="mx-auto flex w-full max-w-[540px] flex-col gap-5 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:gap-6 sm:p-8">
            <div className="flex flex-col gap-2">
              <label
                htmlFor="name"
                className="text-[14px] font-medium text-[#36231F]"
              >
                Your Name
              </label>
              <input
                id="name"
                type="text"
                placeholder="Enter your name"
                className="w-full rounded-xl border border-gray-200 bg-page px-4 py-3 text-[14px] text-[#36231F] outline-none transition focus:border-textBrown focus:ring-2 focus:ring-textBrown/10 placeholder:text-gray-400"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label
                htmlFor="email"
                className="text-[14px] font-medium text-[#36231F]"
              >
                Email Address
              </label>
              <input
                id="email"
                type="email"
                placeholder="Enter your email"
                className="w-full rounded-xl border border-gray-200 bg-page px-4 py-3 text-[14px] text-[#36231F] outline-none transition focus:border-textBrown focus:ring-2 focus:ring-textBrown/10 placeholder:text-gray-400"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label
                htmlFor="message"
                className="text-[14px] font-medium text-[#36231F]"
              >
                Your Message
              </label>
              <textarea
                id="message"
                rows="5"
                placeholder="Write your message..."
                className="w-full resize-y rounded-xl border border-gray-200 bg-page px-4 py-3 text-[14px] text-[#36231F] outline-none transition focus:border-textBrown focus:ring-2 focus:ring-textBrown/10 placeholder:text-gray-400"
              />
            </div>

            <button type="submit" className="w-full">
              <Btn
                text="text-[15px] sm:text-[17px]"
                color="text-white"
                width="w-full"
                bg="bg-btnBrown"
                children="Send message"
              />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contacts;
