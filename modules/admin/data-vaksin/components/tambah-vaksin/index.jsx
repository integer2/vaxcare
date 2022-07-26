import React from "react";
import ModalContainer from "../../../../../components/modal-container";
import { useVaksin } from "../../../../../context/vaksin";
import { XIcon } from "@heroicons/react/outline";

const TambahVaksin = () => {
  const { setShowTambahVaksin } = useVaksin();

  const closeModal = () => {
    setShowTambahVaksin(false);
  };
  
  return (
    <ModalContainer onClick={closeModal}>
      <div className="bg-white p-7 flex flex-col gap-7 rounded-[10px]">
        <div className="flex justify-between items-center">
          <button className="text-white bg-multiplayer-orange p-2 whitespace-nowrap rounded-[5px] font-medium">
            Tambah Data Vaksin
          </button>
          <button onClick={closeModal}>
            <XIcon className="h-7 text-gray-7" />
          </button>
        </div>
        <div className="flex gap-3">
          <div>
            <label
              className="block font-medium mb-2 text-gray-1"
              htmlFor="nama-vaksin"
            >
              Nama
            </label>
            <input
              className="border border-gray-7 block p-2 text-gray-7 focus:outline-gray-7 rounded-md w-40"
              type="text"
              id="nama-vaksin"
            />
          </div>
          <div>
            <label
              className="block font-medium mb-2 text-gray-1"
              htmlFor="no_batch"
            >
              Nomor Batch
            </label>
            <input
              className="border border-gray-7 block p-2 text-gray-7 focus:outline-gray-7 rounded-md w-40"
              type="text"
              id="no_batch"
            />
          </div>
          <div>
            <label
              className="block font-medium mb-2 text-gray-1"
              htmlFor="stok"
            >
              Stok
            </label>
            <input
              className="border border-gray-7 block p-2 text-gray-7 focus:outline-gray-7 rounded-md w-20"
              type="number"
              id="stok"
            />
          </div>
        </div>
      </div>
    </ModalContainer>
  );
};

export default TambahVaksin;
