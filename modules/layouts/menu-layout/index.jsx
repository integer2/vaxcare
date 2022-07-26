import React, { useEffect } from "react";
import MenuSidebar from "../../../components/menu-sidebar";
import { useAuth } from "../../../context/auth";
import { useRouter } from "next/router";
import UserBoardHero from "../../../components/user-board-hero";
import menuAdmin from "../../../data/menu-admin";
import menuPeserta from "../../../data/menu-peserta";

const MenuLayout = ({ children }) => {
  return (
    <div className="bg-gray-8">
      <UserBoardHero />
      <div className="menu-layout-wrapper container">
        <div className="max-w-[274px] w-full">
          <div>
            <MenuSidebar />
          </div>
        </div>
        <div className="relative -top-16 w-full">{children}</div>
      </div>
    </div>
  );
};

export default MenuLayout;
