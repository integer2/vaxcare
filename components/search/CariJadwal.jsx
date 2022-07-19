import React from "react";

const CariJadwal = () => {
  return (
    <>
      <form className="bg-white rounded-[20px] shadow-md px-[50px] py-9 mx-auto">
        <div className="flex flex-col md:flex-row gap-[34px] justify-center">
          <div className="pr-5 md:border-r-2 w-full">
            <label
              htmlFor="lokasi"
              className="block text-20px font-medium text-gray-3 mb-2"
            >
              Lokasi
            </label>
            <select
              id="lokasi"
              className="w-full text-20px font-medium text-blue-3 focus:outline-none"
            >
              <option value="">Semua</option>
            </select>
          </div>
          <div className="pr-5 md:border-r-2 w-full">
            <label
              htmlFor="tanggal"
              className="block text-20px font-medium text-gray-3 mb-2"
            >
              Tanggal
            </label>
            <input
              type="date"
              id="tanggal"
              className="w-full text-20px font-medium text-blue-3 focus:outline-none"
            />
          </div>
          <div className="pr-5 md:border-r-2 w-full">
            <h3 className="block text-20px font-medium text-gray-3 mb-2">
              Vaksinasi Pada
            </h3>
            <p className="w-full text-20px font-medium text-blue-3 focus:outline-none">
              Semua, 4 Juli 2022
            </p>
          </div>
          <div className="self-center w-full md:w-auto">
            <button
              type="submit"
              className="bg-multiplayer-orange py-4 px-10 text-white rounded-[10px] w-full md:w-auto flex items-center justify-center"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-8 w-8"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2.5"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </button>
          </div>
        </div>
      </form>
    </>
  );
};

export default CariJadwal;
