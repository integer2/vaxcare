import Link from "next/link";
import { useRouter } from "next/router";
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
  const router = useRouter();
  return (
    <div className="sticky h-full py-5 pb-10 px-5 w-full">
      <div className="flex flex-col gap-10 text-gray-2 w-full pl-14 font-medium text-24px">
        {menuList.map((menu, index) => {
          return (
            <Link key={index} href={menu.href}>
              <a className={router.route === menu.href ? "text-gray-1" : ""}>{menu.label}</a>
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default MenuSidebar;
