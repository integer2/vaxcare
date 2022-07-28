import { BookOpenIcon, CheckIcon, XIcon } from "@heroicons/react/outline";
import React from "react";

export const DashboardCardOrange = ({ counter, label }) => {
  return (
    <div className="bg-multiplayer-orange flex-1 p-5 md:p-7 lg:p-10 rounded-3xl flex flex-col gap-5 shadow-lg">
      <div className="flex items-center gap-4">
        <div className="bg-white p-3 rounded-full">
          <BookOpenIcon className="h-5 w-5 text-multiplayer-orange" />
        </div>
        <div className="text-white font-medium text-20px">{counter}</div>
      </div>
      <div className="text-white text-20px font-medium">{label}</div>
    </div>
  );
};

export const DashboardCardGreen = ({ counter, label }) => {
  return (
    <div className="bg-multiplayer-green flex-1 p-5 md:p-7 lg:p-10 rounded-3xl flex flex-col gap-5 shadow-lg">
      <div className="flex items-center gap-4">
        <div className="bg-white p-3 rounded-full">
          <CheckIcon className="h-5 w-5 text-multiplayer-green" />
        </div>
        <div className="text-white font-medium text-20px">{counter}</div>
      </div>
      <div className="text-white text-20px font-medium">{label}</div>
    </div>
  );
};

export const DashboardCardRed = ({ counter, label }) => {
  return (
    <div className="bg-multiplayer-red flex-1 p-5 md:p-7 lg:p-10 rounded-3xl flex flex-col gap-5 shadow-lg">
      <div className="flex items-center gap-4">
        <div className="bg-white p-3 rounded-full">
          <XIcon className="h-5 w-5 text-multiplayer-red" />
        </div>
        <div className="text-white font-medium text-20px">{counter}</div>
      </div>
      <div className="text-white text-20px font-medium">{label}</div>
    </div>
  );
};
