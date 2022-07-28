import React from "react";

const JadwalCard = () => {
  return (
    <div className="bg-white shadow-md rounded-[10px] px-12 py-8 border">
      <div className="flex flex-col gap-10">
        <div className="flex justify-between">
          <div>
            <h2 className="text-24px text-gray-1 font-medium">
              Rumah Sakit, 4 Juli 2022
            </h2>
            <h1 className="text-blue-3 text-32px font-semibold">
              08.00 WIB - 09.00 WIB
            </h1>
            <p className="text-gray-2">
              Harap Melaksanakan Vaksinasi pada tepat waktu
            </p>
          </div>
          <div>
            <div className="text-multiplayer-red font-medium border border-multiplayer-red px-6 py-2 bg-white rounded-md">
              Sisa Kuota 20
            </div>
          </div>
        </div>
        <div className="flex justify-between items-center">
          <div className="bg-blue-3 px-6 py-2 text-white font-semibold rounded-md">
            #Moderna
          </div>
          <div className="py-2 px-6 bg-multiplayer-orange text-white font-medium rounded-md">
            Pilih
          </div>
        </div>
      </div>
    </div>
  );
};

export default JadwalCard;
