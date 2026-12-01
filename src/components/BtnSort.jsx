import React from "react";

const BtnSort = ({ color, bg, children }) => {
  return <button className={`rounded-[] px-[] py-[] cursor-pointer ${bg} ${color}`}>{children}</button>;
};

export default BtnSort;
