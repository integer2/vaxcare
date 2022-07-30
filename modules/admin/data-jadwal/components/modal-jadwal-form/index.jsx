import { XIcon } from "@heroicons/react/solid";
import React, { useEffect, useState } from "react";
import FormAlert from "../../../../../components/form-validation-alert";
import ModalContainer from "../../../../../components/modal-container";

import { useForm } from "react-hook-form";
import { setMaxLength, setRequired } from "../../../../../utils/validator";

const ModalJadwalForm = ({
  closeModal,
  onSubmit,
  defaultVaksinData,
  label,
  disabled,
  vaksinList,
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
        <div className="grid grid-cols-2 gap-4 text-left">
          <div className="w-80">
            <label
              className="block font-medium mb-2 text-gray-1 text-16px"
              htmlFor="tanggal"
            >
              Tanggal
            </label>
            <input
              className="border border-gray-7 block p-2 text-gray-7 focus:outline-gray-7 rounded-md w-full text-16px disabled:bg-gray-100"
              type="date"
              id="tanggal"
              disabled={disabled}
              {...register("tanggal", {
                required: setRequired("Tanggal"),
              })}
            />
            {errors?.tanggal && <FormAlert message={errors.tanggal.message} />}
          </div>
          <div className="w-80">
            <label
              className="block font-medium mb-2 text-gray-1 text-16px"
              htmlFor="no_batch_vaksin"
            >
              Jenis Vaksin
            </label>
            <select
              className="border border-gray-7 block p-2 text-gray-7 focus:outline-gray-7 rounded-md w-full text-16px disabled:bg-gray-100"
              type="text"
              id="no_batch_vaksin"
              {...register("no_batch_vaksin", {
                required: setRequired("Jenis Vaksin"),
              })}
            >
              <option value="">
                {vaksinList?.length === 0
                  ? "Tidak ada vaksin yang tersedia"
                  : "Pilih Jenis Vaksin"}
              </option>
              {vaksinList.map((vaksin, index) => {
                return (
                  <option
                    key={index}
                    value={vaksin.no_batch_vaksin}
                    selected={
                      parseInt(defaultVaksinData?.no_batch_vaksin) ===
                      parseInt(vaksin?.no_batch_vaksin)
                    }
                  >
                    {`${vaksin.no_batch_vaksin} - ${vaksin.nama} (${vaksin.sisa})`}
                  </option>
                );
              })}
            </select>
            {errors?.no_batch_vaksin && (
              <FormAlert message={errors.no_batch_vaksin.message} />
            )}
          </div>
          <div className="w-80">
            <label
              className="block font-medium mb-2 text-gray-1 text-16px"
              htmlFor="waktu_mulai"
            >
              Waktu Mulai
            </label>
            <input
              className="border border-gray-7 block p-2 text-gray-7 focus:outline-gray-7 rounded-md w-full text-16px disabled:bg-gray-100"
              type="time"
              id="waktu_mulai"
              {...register("waktu_mulai", {
                required: setRequired("Waktu Mulai"),
              })}
            />
            {errors?.waktu_mulai && (
              <FormAlert message={errors.waktu_mulai.message} />
            )}
          </div>
          <div className="w-80">
            <label
              className="block font-medium mb-2 text-gray-1 text-16px"
              htmlFor="waktu_selesai"
            >
              Waktu Selesai
            </label>
            <input
              className="border border-gray-7 block p-2 text-gray-7 focus:outline-gray-7 rounded-md w-full text-16px disabled:bg-gray-100"
              type="time"
              id="waktu_selesai"
              {...register("waktu_selesai", {
                required: setRequired("Waktu Selesai"),
              })}
            />
            {errors?.waktu_selesai && (
              <FormAlert message={errors.waktu_selesai.message} />
            )}
          </div>
          <div className="w-80">
            <label
              className="block font-medium mb-2 text-gray-1 text-16px"
              htmlFor="lokasi"
            >
              Lokasi
            </label>
            <input
              className="border border-gray-7 block p-2 text-gray-7 focus:outline-gray-7 rounded-md w-full text-16px disabled:bg-gray-100"
              type="text"
              id="lokasi"
              placeholder="Lokasi"
              {...register("lokasi", {
                required: setRequired("Lokasi"),
                maxLength: setMaxLength("Lokasi", 128),
              })}
            />
            {errors?.lokasi && <FormAlert message={errors.lokasi.message} />}
          </div>
          <div className="w-80">
            <label
              className="block font-medium mb-2 text-gray-1 text-16px"
              htmlFor="kuota"
            >
              Kuota
            </label>
            <input
              className="border border-gray-7 block p-2 text-gray-7 focus:outline-gray-7 rounded-md w-full text-16px disabled:bg-gray-100"
              type="number"
              id="kuota"
              placeholder="Kuota"
              min={1}
              {...register("kuota", {
                required: setRequired("Kuota"),
                maxLength: setMaxLength("Kuota", 11),
                min: {
                  message: "Kuota tidak boleh kurang dari 1",
                  value: 1,
                },
              })}
            />
            {errors?.kuota && <FormAlert message={errors.kuota.message} />}
          </div>
        </div>
      </form>
    </ModalContainer>
  );
};

export default ModalJadwalForm;
