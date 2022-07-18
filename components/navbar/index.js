import { useRouter } from "next/router";
import React, { useEffect } from "react";
import Link from "next/link";
import Image from "next/image";

const Navbar = () => {
  const router = useRouter();
  const [isScroll, setIsScroll] = React.useState(false);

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
      className={`fixed z-50 w-full transition-all ${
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
              <Link
                href="/masuk"
                className="border border-light-1 px-5 py-2 rounded-[5px] font-medium bg-blue-3 text-light-1 block"
              >
                <div className="border border-light-1 px-5 py-2 rounded-[5px] font-medium bg-blue-3 text-light-1 block cursor-pointer">
                  Masuk
                </div>
              </Link>
              <Link href="/daftar">
                <div className="border border-light-1 px-5 py-2 rounded-[5px] font-medium bg-light-1 text-blue-3 block cursor-pointer">
                  Daftar
                </div>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
