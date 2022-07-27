import { PencilAltIcon, TrashIcon } from "@heroicons/react/outline";
import React, { useEffect } from "react";
import { useVaksin } from "../../../../../context/vaksin";
import EditVaksin from "../edit-vaksin";

const DataTableRow = ({ no_batch_vaksin, id_administrator, nama, stok }) => {
  const [showEditVaksin, setShowEditVaksin] = React.useState(false);

  const openModalEdit = () => {
    setShowEditVaksin(true);
  };

  return (
    <>
      {showEditVaksin && (
        <EditVaksin
          vaksinData={{ no_batch_vaksin, nama, id_administrator, stok }}
          closeModal={() => setShowEditVaksin(false)}
        />
      )}
      <tr>
        <td className="py-4">{nama}</td>
        <td className="py-4">{no_batch_vaksin}</td>
        <td className="py-4">{stok}</td>
        <td className="py-4 flex items-center justify-center gap-4">
          <button onClick={openModalEdit}>
            <PencilAltIcon className="text-blue-3 h-5" />
          </button>
          <button>
            <TrashIcon className="text-multiplayer-red h-5" />
          </button>
        </td>
      </tr>
    </>
  );
};

export default DataTableRow;
