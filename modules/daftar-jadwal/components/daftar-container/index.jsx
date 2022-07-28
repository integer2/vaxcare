import React from "react";
import { useDaftarJadwal } from "../../context";
import JadwalCard from "../jadwal-card";

const DaftarContainer = () => {
  const { listJadwal } = useDaftarJadwal();

  return (
    <div className="space-y-10">
      {listJadwal.length > 0 ? (
        listJadwal.map((jadwal, index) => (
          <JadwalCard key={index} jadwal={jadwal} />
        ))
      ) : (
        <div className="text-center text-3xl font-medium text-gray-3 flex items-center justify-center px-6 py-6 border-2 rounded-lg">
          <div className="">Jadwal Tidak Ditemukan!</div>
        </div>
      )}
    </div>
  );
};

export default DaftarContainer;
