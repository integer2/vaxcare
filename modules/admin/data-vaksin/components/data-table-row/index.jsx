import { PencilAltIcon, TrashIcon } from "@heroicons/react/outline";
import React, { useEffect } from "react";
import { useVaksin } from "../../../../../context/vaksin";
import DeleteVaksin from "../delete-vaksin";
import EditVaksin from "../edit-vaksin";

const DataTableRow = ({ no_batch_vaksin, id_administrator, nama, stok }) => {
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
        <td className="py-4">{nama}</td>
        <td className="py-4">{no_batch_vaksin}</td>
        <td className="py-4">{stok}</td>
        <td className="py-4 flex items-center justify-center gap-4">
          <button onClick={openModalEdit}>
            <PencilAltIcon className="text-blue-3 h-5" />
          </button>
          <button onClick={openModalDelete}>
            <TrashIcon className="text-multiplayer-red h-5" />
          </button>
          {showEditVaksin && (
            <EditVaksin
              vaksinData={{ no_batch_vaksin, nama, id_administrator, stok }}
              closeModal={closeModalEdit}
            />
          )}

          {showDeleteVaksin && (
            <DeleteVaksin
              closeModal={closeModalDelete}
              dataVaksin={{ no_batch_vaksin, id_administrator }}
            />
          )}
        </td>
      </tr>
    </>
  );
};

export default DataTableRow;
