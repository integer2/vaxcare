import React from "react";
import ModalContainer from "../../../../../components/modal-container";
import { useVaksin } from "../../../../../context/vaksin";
import { XIcon } from "@heroicons/react/outline";
import { useForm } from "react-hook-form";
import { setMaxLength, setRequired } from "../../../../../utils/validator";
import { useAuth } from "../../../../../context/auth";
import FormAlert from "../../../../../components/form-validation-alert";
import { toast } from "react-toastify";
import { API } from "../../../../../services/api.service";

const TambahVaksin = () => {
  const { setShowTambahVaksin, setVaksin } = useVaksin();

  const closeModal = () => {
    setShowTambahVaksin(false);
  };

  const { user } = useAuth();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      id_administrator: user?.id,
    },
  });

  const onSubmit = async (data) => {
    try {
      await API().post("/vaksin/tambah", data);
      setVaksin((prevValue) => [...prevValue, data]);
      toast.success("Data berhasil ditambahkan");
      closeModal();
    } catch (error) {
      toast.error("Data gagal ditambahakan. No Batch sudah ada.");
    }
  };

  return (
    <ModalContainer onClick={closeModal}>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-white p-7 flex flex-col gap-7 rounded-[10px]"
      >
        <div className="flex justify-between items-center">
          <button className="text-white bg-multiplayer-orange p-2 whitespace-nowrap rounded-[5px] font-medium">
            Tambah Data Vaksin
          </button>
          <button onClick={closeModal}>
            <XIcon className="h-7 text-gray-7" />
          </button>
        </div>
        <div className="flex gap-3">
          <div className="w-40">
            <label
              className="block font-medium mb-2 text-gray-1"
              htmlFor="nama-vaksin"
            >
              Nama
            </label>
            <input
              className="border border-gray-7 block p-2 text-gray-7 focus:outline-gray-7 rounded-md w-full"
              type="text"
              id="nama-vaksin"
              {...register("nama", {
                required: setRequired("Nama Vaksin"),
                maxLength: setMaxLength(36),
              })}
            />
            {errors?.nama && <FormAlert message={errors.nama.message} />}
          </div>
          <div className="w-40 ">
            <label
              className="block font-medium mb-2 text-gray-1"
              htmlFor="no_batch"
            >
              Nomor Batch
            </label>
            <input
              className="border border-gray-7 block p-2 text-gray-7 focus:outline-gray-7 rounded-md w-full"
              type="text"
              id="no_batch"
              {...register("no_batch_vaksin", {
                required: setRequired("Nomor Batch"),
                maxLength: setMaxLength("Nomor Batch", 11),
                // number only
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
              className="block font-medium mb-2 text-gray-1"
              htmlFor="stok"
            >
              Stok
            </label>
            <input
              className="border border-gray-7 block p-2 text-gray-7 focus:outline-gray-7 rounded-md w-full"
              type="number"
              id="stok"
              min={0}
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

export default TambahVaksin;
