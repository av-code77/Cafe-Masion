import { ArrowRight } from "lucide-react";
import React from "react";

const Btn = ({ text, bg, color, children, border,width }) => {
  return (
    <button
      className={`${text} ${bg} ${color} ${border}  ${width} inline-flex cursor-pointer items-center justify-center gap-[10px] rounded-[30px] border px-[28px] py-[12px] transition-all duration-300 hover:-translate-y-[2px] hover:shadow-md hover:brightness-90 active:translate-y-0 active:scale-95`}
    >
      {children} <ArrowRight />
    </button>
  );
};

export default Btn;
