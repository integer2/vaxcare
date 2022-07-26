import { PencilAltIcon, TrashIcon } from "@heroicons/react/outline";
import React from "react";

const DataTableRow = ({ no_batch_vaksin, id_administrator, nama, stok }) => {
  const handleDelete = async () => {
    alert("delete vaksin id: " + no_batch_vaksin + " dengan id admin: " + id_administrator);
  };

  const handleUpdate = async () => {
    alert("update vaksin id: " + no_batch_vaksin + " dengan id admin: " + id_administrator);
  };

  return (
    <tr>
      <td className="py-4">{nama}</td>
      <td className="py-4">{no_batch_vaksin}</td>
      <td className="py-4">{stok}</td>
      <td className="py-4 flex items-center justify-center gap-4">
        <button onClick={handleUpdate}>
          <PencilAltIcon className="text-blue-3 h-5" />
        </button>
        <button onClick={handleDelete}>
          <TrashIcon className="text-multiplayer-red h-5" />
        </button>
      </td>
    </tr>
  );
};

export default DataTableRow;
