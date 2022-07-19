import React from "react";
import { ArrowLeftIcon } from "@heroicons/react/solid";
import { useRouter } from "next/router";

import Link from "next/link"

const Masuk = () => {
  const router = useRouter();
  return (
    <div className="bg-blue-3 py-16 min-h-screen flex h-full flex-col relative">
      <button
        onClick={() => {
          router.push("/");
        }}
        className="absolute top-6 left-6"
      >
        <ArrowLeftIcon className="h-8 w-8 text-white" />
      </button>
      <div className="container h-full w-full flex items-center justify-center my-auto">
        <form
          onSubmit={(e) => {
            e.preventDefault();
          }}
          className="bg-white shadow-md rounded-[10px] px-20 py-16 max-w-[555px] w-full"
        >
          <div className="mb-16">
            <h1 className="text-24px font-semibold text-blue-3 text-center">
              Selamat Datang
            </h1>
            <p className="text-center font-medium text-gray-2">
              Memudahkan anda vaksin ygy
            </p>
          </div>
          <div className="flex flex-col gap-5">
            <div>
              <label
                htmlFor="id_peserta"
                className="block mb-1 text-14px font-medium after:content-['*'] after:text-multiplayer-red"
              >
                No Telepon
              </label>
              <input
                type="text"
                className="border w-full rounded px-3 py-2 text-14px text-gray-1 border-gray-4"
                required
              />
            </div>
            <div>
              <label
                htmlFor="id_peserta"
                className="block mb-1 text-14px font-medium after:content-['*'] after:text-multiplayer-red"
              >
                Password
              </label>
              <input
                type="password"
                className="border w-full rounded px-3 py-2 text-14px text-gray-1 border-gray-4"
                required
              />
            </div>
            <div className="flex items-center gap-2">
              <input type="checkbox" id="setuju" className="border border-gray-4" />
              <label htmlFor="setuju" className="font-normal text-gray-1 text-14px">Mematuhi semua keputusan</label>
            </div>
          </div>
          <div className="flex flex-col gap-8 mt-8">
            <button type="submit" className="w-full flex items-center justify-center bg-multiplayer-orange text-white font-medium py-2 rounded-md">Masuk</button>

            <p className="text-14px text-gray-1 text-center">Belum punya akun ? <span className="font-semibold"><Link href="/">Daftar</Link></span></p>

            <button type="submit" className="w-full flex items-center justify-center bg-transparent border border-gray-2 text-gray-1 font-medium py-2 rounded-md">Masuk Sebagai Administrator</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Masuk;
