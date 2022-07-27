import { XIcon } from "@heroicons/react/solid";
import React from "react";
import FormAlert from "../../../../../components/form-validation-alert";
import ModalContainer from "../../../../../components/modal-container";

import { useForm } from "react-hook-form";
import { setMaxLength, setRequired } from "../../../../../utils/validator";

const ModalVaksinForm = ({ closeModal, onSubmit, defaultVaksinData, label, disabled }) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: defaultVaksinData,
  });
  return (
    <ModalContainer onClick={closeModal}>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-white p-7 flex flex-col gap-7 rounded-[10px]"
      >
        <div className="flex justify-between items-center">
          <button className="text-white bg-multiplayer-orange p-3 whitespace-nowrap rounded-[5px] font-medium text-16px">
            {label}
          </button>
          <button onClick={closeModal}>
            <XIcon className="h-7 text-gray-7" />
          </button>
        </div>
        <div className="flex gap-3 text-left">
          <div className="w-40">
            <label
              className="block font-medium mb-2 text-gray-1 text-16px"
              htmlFor="nama-vaksin"
            >
              Nama
            </label>
            <input
              className="border border-gray-7 block p-2 text-gray-7 focus:outline-gray-7 rounded-md w-full text-16px"
              type="text"
              id="nama-vaksin"
              defaultValue={defaultVaksinData?.nama}
              {...register("nama", {
                required: setRequired("Nama Vaksin"),
                maxLength: setMaxLength(36),
              })}
            />
            {errors?.nama && <FormAlert message={errors.nama.message} />}
          </div>
          <div className="w-40 ">
            <label
              className="block font-medium mb-2 text-gray-1 text-16px"
              htmlFor="no_batch"
            >
              Nomor Batch
            </label>
            <input
              className="border border-gray-7 block p-2 text-gray-7 focus:outline-gray-7 rounded-md w-full text-16px disabled:bg-gray-100"
              type="text"
              id="no_batch"
              disabled={disabled}
              defaultValue={defaultVaksinData?.no_batch_vaksin}
              {...register("no_batch_vaksin", {
                required: setRequired("Nomor Batch"),
                maxLength: setMaxLength("Nomor Batch", 11),
                pattern: {
                  message: "Nomor Batch hanya boleh angka",
                  value: /^[0-9]+$/,
                },
              })}
            />
            {errors?.no_batch_vaksin && (
              <FormAlert message={errors.no_batch_vaksin.message} />
            )}
          </div>
          <div className="w-20">
            <label
              className="block font-medium mb-2 text-gray-1 text-16px"
              htmlFor="stok"
            >
              Stok
            </label>
            <input
              className="border border-gray-7 block p-2 text-gray-7 focus:outline-gray-7 rounded-md w-full text-16px"
              type="number"
              id="stok"
              min={0}
              defaultValue={defaultVaksinData?.stok}
              {...register("stok", {
                required: setRequired("Stok"),
                min: {
                  value: 0,
                  message: "Stok tidak boleh kurang dari 0",
                },
                maxLength: setMaxLength("Stok", 11),
              })}
            />
            {errors?.stok && <FormAlert message={errors.stok.message} />}
          </div>
        </div>
      </form>
    </ModalContainer>
  );
};

export default ModalVaksinForm;
