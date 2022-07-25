import React from "react";
import MenuSidebar from "../../../components/menu-sidebar";
import { useAuth } from "../../../context/auth";
import { BookOpenIcon } from "@heroicons/react/outline";
import { DashboardCardGreen, DashboardCardOrange, DashboardCardRed } from "../../../components/dashboard-card";

const MenuLayout = ({ children }) => {
  const { user } = useAuth();
  return (
    <div>
      <div className="w-full relative h-[268px]  bg-blue-3">
        <div className="flex container">
          <div className="flex flex-col items-center justify-center py-12 max-w-[274px] w-full gap-4">
            <div className="h-[100px] w-[100px] bg-white rounded-full"></div>
            <div className="text-white text-center">
              <p className="mb-2 text-24px font-medium">{user.nama_lengkap}</p>
              <p className="font-medium">{user.id}</p>
            </div>
          </div>
          <div className="w-full pt-20">
            <div className="outline-[3px] outline outline-white w-full block rounded-lg py-5 px-4 text-24px font-medium text-white">
              Tiket
            </div>
          </div>
        </div>
      </div>
      <div className="menu-layout-wrapper container">
        <div className="max-w-[274px] w-full">
          <div>
            <MenuSidebar />
          </div>
        </div>
        <div className="relative -top-16 w-full">
          <div className="flex w-full gap-5">
            <DashboardCardOrange counter={0} label={"Total Vaksin"} />
            <DashboardCardGreen counter={0} label={"Total Vaksin"} />
            <DashboardCardRed counter={0} label={"Total Vaksin"} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default MenuLayout;
