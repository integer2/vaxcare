import Link from "next/link";
import React from "react";

const menuList = [
  {
    label: "Dashboard",
    href: "/peserta/dashboard",
  },
  {
    label: "Tiket",
    href: "/peserta/tiket",
  },
  {
    label: "Sertifikat",
    href: "/peserta/sertifikat",
  },
  {
    label: "Profile",
    href: "/peserta/profile",
  },
];

const MenuSidebar = ({ dataMenu }) => {
  console.log("p");
  return (
    <div className="fixed">
      <div className="flex flex-col">
        {menuList.map((menu, index) => {
          return (
            <Link key={index} href={menu.href}>
              <a>{menu.label}</a>
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default MenuSidebar;
