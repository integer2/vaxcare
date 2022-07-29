import { XIcon } from "@heroicons/react/solid";
import React from "react";
import FormAlert from "../../../../../components/form-validation-alert";
import ModalContainer from "../../../../../components/modal-container";

import { useForm } from "react-hook-form";
import {
  setMaxLength,
  setRequired,
  validasiForm,
} from "../../../../../utils/validator";

const ModalStaffMedisForm = ({
  closeModal,
  onSubmit,
  defaultVaksinData,
  label,
  disabled,
}) => {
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
        <div className="grid grid-cols-2 gap-3 text-left">
          <div className="w-80">
            <label
              className="block font-medium mb-2 text-gray-1 text-16px"
              htmlFor="id"
            >
              ID Staff Medis
            </label>
            <input
              className="border border-gray-7 block p-2 text-gray-7 focus:outline-gray-7 rounded-md w-full text-16px disabled:bg-gray-100"
              type="text"
              id="id"
              disabled={disabled}
              {...register("id", {
                required: setRequired("ID Staff Medis"),
                maxLength: setMaxLength("ID Staff Medis", 16),
              })}
            />
            {errors?.id && <FormAlert message={errors.id.message} />}
          </div>
          <div className="w-80">
            <label
              className="block font-medium mb-2 text-gray-1 text-16px"
              htmlFor="nama"
            >
              Nama
            </label>
            <input
              className="border border-gray-7 block p-2 text-gray-7 focus:outline-gray-7 rounded-md w-full text-16px disabled:bg-gray-100"
              type="text"
              id="nama"
              {...register("nama_lengkap", {
                required: setRequired("Nama Lengkap"),
                maxLength: setMaxLength("Nama Lengakp", 16),
              })}
            />
            {errors?.nama_lengkap && (
              <FormAlert message={errors.nama_lengkap.message} />
            )}
          </div>
          <div className="w-80">
            <label
              className="block font-medium mb-2 text-gray-1 text-16px"
              htmlFor="alamat"
            >
              Alamat
            </label>
            <input
              className="border border-gray-7 block p-2 text-gray-7 focus:outline-gray-7 rounded-md w-full text-16px disabled:bg-gray-100"
              type="text"
              id="nama"
              {...register("alamat", {
                required: setRequired("Alamat"),
                maxLength: setMaxLength("Alamat", 16),
              })}
            />
            {errors?.alamat && <FormAlert message={errors.alamat.message} />}
          </div>
          <div className="w-80">
            <label
              className="block font-medium mb-2 text-gray-1 text-16px"
              htmlFor="alamat"
            >
              No Telepon
            </label>
            <input
              className="border border-gray-7 block p-2 text-gray-7 focus:outline-gray-7 rounded-md w-full text-16px disabled:bg-gray-100"
              type="tel"
              id="nama"
              {...register("no_telp", validasiForm.no_telp)}
            />
            {errors?.no_telp && <FormAlert message={errors.no_telp.message} />}
          </div>
        </div>
      </form>
    </ModalContainer>
  );
};

export default ModalStaffMedisForm;
