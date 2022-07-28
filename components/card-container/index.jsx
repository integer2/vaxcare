import React from "react";

const CardContainer = ({ children }) => {
  return (
    <div className="p-10 bg-white shadow-lg rounded-[10px] border">{children}</div>
  );
};

export default CardContainer;
