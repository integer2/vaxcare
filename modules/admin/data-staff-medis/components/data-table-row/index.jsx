import { PencilAltIcon, TrashIcon } from "@heroicons/react/outline";
import React from "react";
import DeleteStaff from "../delete-staff";
import EditStaff from "../edit-staff";

const DataTableRow = ({ id, nama_lengkap, alamat, no_telp }) => {
  const [showEditVaksin, setShowEditVaksin] = React.useState(false);
  const [showDeleteVaksin, setShowDeleteVaksin] = React.useState(false);

  const openModalEdit = () => {
    setShowEditVaksin(true);
  };

  const closeModalEdit = () => {
    setShowEditVaksin(false);
  };

  const openModalDelete = () => {
    setShowDeleteVaksin(true);
  };

  const closeModalDelete = () => {
    setShowDeleteVaksin(false);
  };

  return (
    <>
      <tr>
        <td className="py-4">{id}</td>
        <td className="py-4">{nama_lengkap}</td>
        <td className="py-4">{alamat}</td>
        <td className="py-4">{no_telp}</td>
        <td className="py-4 flex items-center justify-center gap-4">
          <button onClick={openModalEdit}>
            <PencilAltIcon className="text-blue-3 h-5" />
          </button>
          <button onClick={openModalDelete}>
            <TrashIcon className="text-multiplayer-red h-5" />
          </button>
          {showEditVaksin && (
            <EditStaff
              staffData={{ id, nama_lengkap, alamat, no_telp }}
              closeModal={closeModalEdit}
            />
          )}

          {showDeleteVaksin && (
            <DeleteStaff closeModal={closeModalDelete} dataStaffMedis={{ id }} />
          )}
        </td>
      </tr>
    </>
  );
};

export default DataTableRow;
