import React, { useEffect, useState } from "react";
import { useLokasi, useSearchJadwal } from "../../hooks/jadwal";
import { formatDate } from "../../utils/format";
import { SearchIcon } from "@heroicons/react/outline";

const CariJadwal = () => {
  const { lokasi } = useLokasi();
  const {
    search,
    handleChangeLokasi,
    handleChangeTanggal,
    handleSearchSubmit,
  } = useSearchJadwal();
  
  return (
    <>
      <form
        onSubmit={handleSearchSubmit}
        className="bg-white border rounded-[20px] shadow-md px-[50px] py-9 mx-auto"
      >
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
              value={search.lokasi.value}
              onChange={handleChangeLokasi}
            >
              <option value="">Semua</option>
              {lokasi.map((data, index) => {
                return (
                  <option key={index} value={data.lokasi}>
                    {data.lokasi}
                  </option>
                );
              })}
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
              value={search.tanggal}
              onChange={handleChangeTanggal}
            />
          </div>
          <div className="pr-5 md:border-r-2 w-full">
            <h3 className="block text-20px font-medium text-gray-3 mb-2">
              Vaksinasi Pada
            </h3>
            <p className="w-full text-20px font-medium text-blue-3 focus:outline-none">
              {search.lokasi.label}, {formatDate(search.tanggal)}
            </p>
          </div>
          <div className="self-center w-full md:w-auto">
            <button
              type="submit"
              className="bg-multiplayer-orange py-4 px-10 text-white rounded-[10px] w-full md:w-auto flex items-center justify-center"
            >
              <SearchIcon className="h-8 w-8" />
            </button>
          </div>
        </div>
      </form>
    </>
  );
};

export default CariJadwal;
