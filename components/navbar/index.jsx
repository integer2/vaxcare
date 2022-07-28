import { useRouter } from "next/router";
import React, { useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { useAuth } from "../../context/auth";
import menuAdmin from "../../data/menu-admin";
import menuPeserta from "../../data/menu-peserta";
import LogoutButton from "../logout-button";

const Navbar = () => {
  const router = useRouter();
  const [isScroll, setIsScroll] = React.useState(false);

  const { isAuthenticated } = useAuth();

  const handleScroll = () => {
    if (window.scrollY > 0) {
      setIsScroll(true);
    } else {
      setIsScroll(false);
    }
  };

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  });

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all ${
        isScroll
          ? "bg-blue-3 shadow-md"
          : `${router.pathname === "/" ? "bg-transparent" : "bg-blue-3"}`
      }`}
    >
      <div className="container">
        <div className="flex items-center justify-between py-5">
          <div className="shrink-0">
            <Link href={"/"}>
              <div className="relative h-10 w-36 brightness-0 invert cursor-pointer">
                <Image
                  src="/vaxcare.png"
                  alt="vaxcare"
                  layout="fill"
                  objectFit="cover"
                  priority={true}
                />
              </div>
            </Link>
          </div>
          <div className="flex items-center gap-[30px]">
            <a href="#" className="block text-light-1 font-medium">
              Informasi
            </a>
            <a href="#" className="block text-light-1 font-medium">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.75}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
                />
              </svg>
            </a>
            <div className="flex items-center gap-[30px]">
              {isAuthenticated ? <MenuAfterLogin /> : <MenuBeforeLogin />}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

function MenuBeforeLogin() {
  return (
    <>
      <Link
        href="/auth/peserta/masuk"
        className="border border-light-1 px-5 py-2 rounded-[5px] font-medium bg-blue-3 text-light-1 block"
      >
        <div className="border border-light-1 px-5 py-2 rounded-[5px] font-medium bg-blue-3 text-light-1 block cursor-pointer">
          Masuk
        </div>
      </Link>
      <Link href="/auth/peserta/daftar">
        <div className="border border-light-1 px-5 py-2 rounded-[5px] font-medium bg-light-1 text-blue-3 block cursor-pointer">
          Daftar
        </div>
      </Link>
    </>
  );
}

function MenuAfterLogin() {
  const { user } = useAuth();
  const [menu, setMenu] = React.useState([]);

  useEffect(() => {
    switch (user.role) {
      case "admin":
        setMenu(menuAdmin);
        break;
      case "peserta":
        setMenu(menuPeserta);
        break;
      default:
        setMenu([]);
        break;
    }
  }, [user]);
  return (
    <div className="px-4 py-2 flex gap-2 items-center bg-white rounded-[5px] relative hover:rounded-b-none cursor-pointer group">
      {/* Button Dropdown */}
      <div className="max-w-[10ch] whitespace-nowrap overflow-hidden text-ellipsis font-medium text-blue-3 ">
        {user.role === "peserta" ? user.nama_lengkap : user.nama}
      </div>
      <div className="text-blue-3">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-6 w-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </div>
      {/* Dropdown */}
      <div className="absolute bottom-0 translate-y-full left-0 bg-inherit shadow-md w-full text-blue-3 font-medium pt-1 pb-2 rounded-b-[5px] hidden transition-all group-hover:block">
        {menu.map((v, index) => {
          return (
            <Link key={index} href={v.href}>
              <a className="block px-4 py-2 hover:bg-blue-2 hover:bg-opacity-20">
                {v.label}
              </a>
            </Link>
          );
        })}
        {user?.role === "admin" && (
          <LogoutButton
            className={
              "block px-4 py-2 hover:bg-blue-2 hover:bg-opacity-20 w-full text-left"
            }
          />
        )}
      </div>
    </div>
  );
}

export default Navbar;
