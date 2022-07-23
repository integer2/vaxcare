import React from "react";
import { ArrowLeftIcon } from "@heroicons/react/solid";
import { useRouter } from "next/router";

const PesertaDaftarPage = () => {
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
          className="bg-white shadow-md rounded-[10px] px-20 pt-16 pb-7 max-w-[957px] w-full"
        >
          <div className="leading-normal mb-9">
            <h1 className="text-blue-3 text-24px font-semibold">
              Silahkan Masukkan Data Diri
            </h1>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-24 gap-y-4 mb-12">
            <div>
              <label
                htmlFor="id_peserta"
                className="block mb-1 text-14px font-medium after:content-['*'] after:text-multiplayer-red"
              >
                ID Peserta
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
                Nama Lengkap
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
                Tanggal Lahir
              </label>
              <input
                type="date"
                className="border w-full rounded px-3 py-2 text-14px text-gray-1 border-gray-4"
                required
              />
            </div>
            <div>
              <label
                htmlFor="id_peserta"
                className="block mb-1 text-14px font-medium after:content-['*'] after:text-multiplayer-red"
              >
                Jenis Kelamin
              </label>
              <select className="border w-full rounded px-3 py-2 text-14px text-gray-1 border-gray-4">
                <option>Pilih Jenis Kelamin</option>
                <option>Laki-Laki</option>
                <option>Perempuan</option>
              </select>
            </div>
            <div>
              <label
                htmlFor="id_peserta"
                className="block mb-1 text-14px font-medium after:content-['*'] after:text-multiplayer-red"
              >
                Nomor Telepon
              </label>
              <input
                type="tel"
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
            <div className=" md:col-span-2">
              <div>
                <label
                  htmlFor="alamat"
                  className="block mb-1 text-14px font-medium after:content-['*'] after:text-multiplayer-red"
                >
                  Alamat
                </label>
                <textarea
                  name=""
                  id=""
                  cols="30"
                  rows="3"
                  className="w-full border px-3 py-2 text-14px text-gray-1 border-gray-4"
                ></textarea>
              </div>
            </div>
          </div>
          <div>
            <div className="flex gap-5 justify-end">
              <button
                type="reset"
                className="inline-flex w-[169px] items-center justify-center py-2 leading-normal border border-multiplayer-red text-multiplayer-red bg-transparent rounded-[5px] font-medium"
              >
                Reset
              </button>
              <button
                type="submit"
                className="inline-flex w-[169px] items-center justify-center py-2 leading-normal border border-multiplayer-orange text-gray-6 bg-multiplayer-orange rounded-[5px] font-medium"
              >
                Daftar
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PesertaDaftarPage;
