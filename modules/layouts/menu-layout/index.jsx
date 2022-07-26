import React from "react";
import MenuSidebar from "../../../components/menu-sidebar";
import UserBoardHero from "../../../components/user-board-hero";;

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
