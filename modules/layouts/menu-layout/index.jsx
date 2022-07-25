import React from "react";
import MenuSidebar from "../../../components/menu-sidebar";
import { useAuth } from "../../../context/auth";
import { useRouter } from "next/router";
import UserBoardHero from "../../../components/user-board-hero";

const MenuLayout = ({ children }) => {
  const router = useRouter();
  const { user } = useAuth();
  return (
    <div>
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
