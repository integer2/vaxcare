import React from "react";

const TiketContainer = ({ children }) => {
  return (
    <div className="bg-white p-10 border shadow-lg rounded-[10px]">
      <h1 className="text-24px font-medium text-dark-1 mb-5">
        Pendaftaran Terkini
      </h1>
      <div className="flex flex-col gap-10">{children}</div>
    </div>
  );
};

export default TiketContainer;
