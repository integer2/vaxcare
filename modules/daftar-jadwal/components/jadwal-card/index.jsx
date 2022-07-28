import React from "react";
import { formatDate, formatTime } from "../../../../utils/format";
import PilihJadwal from "../pilih-jadwal";

const JadwalCard = ({ jadwal }) => {
  return (
    <div className="bg-white shadow-md rounded-[10px] px-12 py-8 border">
      <div className="flex flex-col gap-10">
        <div className="flex justify-between">
          <div>
            <h2 className="text-24px text-gray-1 font-medium">
              {jadwal.lokasi}, {formatDate(jadwal.tanggal)}
            </h2>
            <h1 className="text-blue-3 text-32px font-semibold">
              {formatTime(jadwal.waktu_mulai)} WIB -{" "}
              {formatTime(jadwal.waktu_selesai)} WIB
            </h1>
            <p className="text-gray-2">
              Harap Melaksanakan Vaksinasi pada tepat waktu
            </p>
          </div>
          <div>
            <div className="text-multiplayer-red font-medium border border-multiplayer-red px-6 py-2 bg-white rounded-md">
              Sisa Kuota {jadwal.kuota}
            </div>
          </div>
        </div>
        <div className="flex justify-between items-center">
          <div className="bg-blue-3 px-6 py-2 text-white font-semibold rounded-md">
            #{jadwal["Vaksin"].nama}
          </div>
          <PilihJadwal jadwal={jadwal} />
        </div>
      </div>
    </div>
  );
};

export default JadwalCard;
