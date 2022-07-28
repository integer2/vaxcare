import { PencilAltIcon, TrashIcon } from "@heroicons/react/outline";
import React from "react";
import { formatDate, formatTime } from "../../../../../utils/format";
import DeleteStaff from "../delete-staff";
import EditStaff from "../edit-staff";

const DataTableRow = ({ jadwal }) => {
  const [showEditJadwal, setShowEditJadwal] = React.useState(false);
  const [showDeleteJadwal, setShowDeleteJadwal] = React.useState(false);

  const openModalEdit = () => {
    setShowEditJadwal(true);
  };

  const closeModalEdit = () => {
    setShowEditJadwal(false);
  };

  const openModalDelete = () => {
    setShowDeleteJadwal(true);
  };

  const closeModalDelete = () => {
    setShowDeleteJadwal(false);
  };

  return (
    <>
      <tr>
        <td className="py-4">{formatDate(jadwal.tanggal)}</td>
        <td className="py-4">{jadwal["Vaksin"].nama}</td>
        <td className="py-4">{formatTime(jadwal.waktu_mulai)}</td>
        <td className="py-4">{formatTime(jadwal.waktu_selesai)}</td>
        <td className="py-4">{jadwal.lokasi}</td>
        <td className="py-4">{jadwal.kuota}</td>
        <td className="py-4 flex items-center justify-center gap-4">
          <button onClick={openModalEdit}>
            <PencilAltIcon className="text-blue-3 h-5" />
          </button>
          <button onClick={openModalDelete}>
            <TrashIcon className="text-multiplayer-red h-5" />
          </button>
          {showEditJadwal && (
            <EditStaff
              staffData={{ id, nama_lengkap, alamat, no_telp }}
              closeModal={closeModalEdit}
            />
          )}

          {showDeleteJadwal && (
            <DeleteStaff
              closeModal={closeModalDelete}
              dataStaffMedis={{ id }}
            />
          )}
        </td>
      </tr>
    </>
  );
};

export default DataTableRow;
