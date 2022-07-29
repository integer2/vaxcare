import Link from "next/link";
import React from "react";
import { formatDate, formatTime } from "../../../../../utils/format";
import { QRCodeSVG } from "qrcode.react";

const TiketCard = ({ dataTiket, user }) => {
  console.log(dataTiket);
  return (
    <div className="bg-white rounded-[10px] border shadow-lg p-10 flex flex-col gap-10">
      <div className="flex justify-between items-center">
        <StatusTag status={dataTiket.status} />
        <p className="text-gray-2 text-24px">No Tiket : {dataTiket.no_tiket}</p>
      </div>
      <div className="gap-x-20 gap-y-10 grid grid-cols-3">
        <div className="row-span-3 col-span-1">
          <QRCodeSVG
            className="w-full h-full max-w-[256px]"
            value={`http://localhost:3000/vaksinasi/tiket/${dataTiket.no_tiket}`}
          />
        </div>
        <div className="col-span-2">
          <div>
            <h3 className="font-medium text-gray-2 text-20px">Waktu</h3>
            <h2 className="font-medium text-dark-1 text-24px">{`${formatTime(
              dataTiket.jadwal.waktu_mulai
            )} WIB, ${formatDate(dataTiket.jadwal.tanggal)}`}</h2>
          </div>
        </div>
        <div className="col-span-2">
          <div>
            <h3 className="font-medium text-gray-2 text-20px">Lokasi</h3>
            <h2 className="font-medium text-dark-1 text-24px">
              {dataTiket.jadwal.lokasi}
            </h2>
          </div>
        </div>
        <div className="col-span-2">
          <div>
            <h3 className="font-medium text-gray-2 text-20px">Nama Peserta</h3>
            <h2 className="font-medium text-dark-1 text-24px">
              {user?.nama_lengkap}
            </h2>
          </div>
        </div>
        <div>
          <div>
            <h3 className="font-medium text-gray-2 text-20px">Id Peserta</h3>
            <h2 className="font-medium text-dark-1 text-24px">{user?.id}</h2>
          </div>
        </div>
        <div>
          <div>
            <h3 className="font-medium text-gray-2 text-20px">Jenis Vaksin</h3>
            <h2 className="font-medium text-dark-1 text-24px">
              {dataTiket.jadwal.vaksin.nama}
            </h2>
          </div>
        </div>
        <div>
          <div>
            <h3 className="font-medium text-gray-2 text-20px">Dosis Vaksin</h3>
            <h2 className="font-medium text-dark-1 text-24px">
              {dataTiket.dosis_vaksin}
            </h2>
          </div>
        </div>
      </div>
      <div className="flex justify-between items-center">
        <Link href={"/peserta/dashboard"}>
          <a className="flex py-2 px-6 bg-blue-3 text-white font-medium rounded-md">
            Dashboard
          </a>
        </Link>
        <p className="text-multiplayer-orange font-semibold text-20px">{`${formatTime(
          dataTiket.waktu_pembuatan.split("T")[1]
        )} WIB, ${formatDate(dataTiket.waktu_pembuatan.split("T")[0])}`}</p>
      </div>
    </div>
  );
};

export default TiketCard;

const StatusTag = ({ status }) => {
  if (status === "menunggu") {
    return (
      <div className="py-2 px-6 text-white bg-multiplayer-orange capitalize rounded-lg">
        Status : {status}
      </div>
    );
  } else if (status === "divaksin") {
    return (
      <div className="py-2 px-6 text-white bg-multiplayer-green capitalize rounded-lg">
        Status : {status}
      </div>
    );
  } else if (status === "batal") {
    return (
      <div className="py-2 px-6 text-white bg-multiplayer-red capitalize rounded-lg">
        Status : {status}
      </div>
    );
  }
};
