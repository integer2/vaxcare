import React from "react";
import {
  formatDate,
  formatTime,
  formatUrutan,
} from "../../../../../utils/format";
import { QRCodeSVG } from "qrcode.react";

import { useRouter } from "next/router";

const Card = ({ data }) => {
  const router = useRouter();

  const handleDownloadClick = () => {
    router.push(
      "/peserta/sertifikat/download/[no_tiket]",
      `/peserta/sertifikat/download/${data.no_tiket}`
    );
  };
  return (
    <div className="bg-white rounded-[30px] p-10 shadow-lg border">
      <div className="flex gap-8">
        <div>
          <QRCodeSVG
            value={`http://localhost:5000/peserta/vaksinasi/sertifikat/${data.no_tiket}`}
          />
        </div>
        <div className="flex-1 flex flex-col justify-between gap-5">
          <div className="flex gap-5 justify-between">
            <div>
              <h1 className="capitalize text-dark-1 text-24px font-medium">
                Vaksinasi {formatUrutan(data.dosis_vaksin)}
              </h1>
              <p className="text-gray-3 font-medium">
                {`${formatTime(data.jadwal.waktu_mulai)} WIB, ${formatDate(
                  data.jadwal.tanggal
                )}`}
              </p>
            </div>
            <h2 className="text-20px text-gray-3 font-medium">
              No Tiket : {data.no_tiket}
            </h2>
          </div>
          <button
            onClick={handleDownloadClick}
            className="flex w-full items-center justify-center bg-multiplayer-orange px-6 py-2 text-white font-medium rounded-[5px]"
          >
            Download
          </button>
        </div>
      </div>
    </div>
  );
};

export default Card;
