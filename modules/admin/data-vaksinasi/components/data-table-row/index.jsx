import React from "react";
import { formatDate } from "../../../../../utils/format";

const DataTableRow = ({ dataVaksinasi }) => {
  return (
    <>
      <tr>
        <td className="py-4">
          {!dataVaksinasi.vaksinasi
            ? "00:00"
            : dataVaksinasi.vaksinasi.waktu_penyuntikan}{" "}
          WIB
        </td>
        <td className="py-4">{formatDate(dataVaksinasi.jadwal.tanggal)}</td>
        <td className="py-4">{dataVaksinasi.no_tiket}</td>
        <td className="py-4">{dataVaksinasi.peserta.nama_lengkap}</td>
        <td className="py-4">{dataVaksinasi.dosis_vaksin}</td>
        <td className="py-4 px-4 flex items-center justify-center">
          <StatusLabel status={dataVaksinasi.status} />
        </td>
      </tr>
    </>
  );
};

export default DataTableRow;

export const StatusLabel = ({ status }) => {
  if (status === "menunggu") {
    return (
      <div className="capitalize border w-full px-3 py-2 rounded-full bg-multiplayer-orange text-white">
        {status}
      </div>
    );
  } else if (status === "divaksin") {
    return (
      <div className="capitalize border w-full px-3 py-2 rounded-full bg-multiplayer-green text-white">
        {status}
      </div>
    );
  } else {
    return (
      <div className="capitalize border w-full px-3 py-2 rounded-full bg-multiplayer-red text-white">
        {status}
      </div>
    );
  }
};
