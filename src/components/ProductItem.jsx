import React from "react";
import { Plus } from "lucide-react";

const ProductsItem = (props) => {
  return (
    <div className="group flex h-full flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      {/* IMAGE */}
      <div className="bg-page relative h-[220px] w-full overflow-hidden sm:h-[240px]">
        <img
          src={props.img}
          alt={props.name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      {/* CONTENT */}
      <div className="flex flex-1 flex-col gap-3 p-4 sm:p-5">
        {/* CATEGORY & PRICE */}
        <div className="flex items-center justify-between gap-3">
          <span className="text-textBrownLower text-[14px] font-medium">
            {props.category}
          </span>

          <span className="text-textBrown shrink-0 text-[17px] font-semibold">
            {props.price.toFixed(2)}$
          </span>
        </div>

        {/* NAME */}
        <h2 className="text-[18px] font-semibold text-[#2F2321]">
          {props.name}
        </h2>

        {/* DESCRIPTION */}
        <p className="line-clamp-2 text-[14px] leading-6 text-gray-400">
          {props.description}
        </p>

        {/* BUTTON */}
        <button
          type="button"
          className="bg-btnBrown hover:bg-textBrown mt-auto flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl px-4 py-3 text-[15px] font-medium text-white transition-colors duration-300 active:scale-[0.98]"
        >
          <Plus size={19} />
          Add to order
        </button>
      </div>
    </div>
  );
};

export default ProductsItem;
