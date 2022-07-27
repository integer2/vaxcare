import { XIcon } from "@heroicons/react/solid";
import React from "react";
import { toast } from "react-toastify";
import ModalContainer from "../../../../../components/modal-container";
import { useStaffMedis } from "../../../../../context/staff-medis";
import { useVaksin } from "../../../../../context/vaksin";
import { API } from "../../../../../services/api.service";

const DeleteStaff = ({ closeModal, dataStaffMedis }) => {
  const { deleteStaffMedis } = useStaffMedis();

  const handleDelete = async () => {
    try {
      await deleteStaffMedis(dataStaffMedis);
      toast.success("Data vaksin berhasil dihapus");
    } catch (error) {
      console.log(error);
    } finally {
      closeModal();
    }
  };

  return (
    <ModalContainer onClick={closeModal}>
      <div className="p-6 bg-white max-w-xl w-full flex flex-col gap-6">
        <div className="space-y-2">
          <div className="flex gap-10 items-center">
            <h1 className="text-gray-1 text-24px font-medium">
              Apakah Anda Yakin Ingin Menghapus?
            </h1>
            <button onClick={closeModal}>
              <XIcon className="h-5 w-5 text-gray-7" />
            </button>
          </div>
          <p className="text-left text-gray-500 text-14px">
            Data akan dihapus selamanya!
          </p>
        </div>
        <div className="flex justify-end gap-4">
          <button
            className="border border-multiplayer-red text-14px font-medium bg-white flex px-4 py-2 rounded-[4px] text-multiplayer-red"
            onClick={closeModal}
          >
            Batal
          </button>
          <button
            className="border border-multiplayer-orange text-14px font-medium bg-multiplayer-orange flex px-4 py-2 rounded-[4px] text-white"
            onClick={handleDelete}
          >
            Konfirmasi
          </button>
        </div>
      </div>
    </ModalContainer>
  );
};

export default DeleteStaff;
