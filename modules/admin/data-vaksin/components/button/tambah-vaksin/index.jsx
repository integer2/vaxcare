import { PlusIcon } from "@heroicons/react/outline";
import React from "react";

const ButtonTambahVaksin = ({ onClick }) => {
  const handleClick = () => {
    onClick();
  };
  return (
    <button
      className="bg-multiplayer-orange flex gap-2 p-2 text-white font-medium rounded-[5px] whitespace-nowrap items-center"
      onClick={handleClick}
    >
      <PlusIcon className="w-4" />
      Tambah Vaksin
    </button>
  );
};

export default ButtonTambahVaksin;
