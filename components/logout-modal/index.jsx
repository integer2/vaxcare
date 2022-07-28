import React from "react";
import { useAuth } from "../../context/auth";
import ModalContainer from "../modal-container";
import { XIcon } from "@heroicons/react/solid";

const LogoutModal = () => {
  const { setShowLogout, logout } = useAuth();

  const closeModal = () => {
    setShowLogout(false);
  };

  const handleLogout = () => {
    setShowLogout(false);
    logout();
  };

  return (
    <ModalContainer onClick={closeModal}>
      <div className="p-6 bg-white max-w-xl w-full flex flex-col gap-6">
        <div className="space-y-2">
          <div className="flex gap-10 items-center">
            <h1 className="text-gray-1 text-24px font-medium">
              Apakah Anda Yakin Keluar?
            </h1>
            <button onClick={closeModal}>
              <XIcon className="h-5 w-5 text-gray-7" />
            </button>
          </div>
          <p className="text-left text-gray-500 text-14px">
            Anda akan login kembali ketika keluar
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
            onClick={handleLogout}
          >
            Konfirmasi
          </button>
        </div>
      </div>
    </ModalContainer>
  );
};

export default LogoutModal;
